import { test } from "node:test";
import assert from "node:assert/strict";
import {
  checkContactRateLimit,
  checkRateLimit,
  evaluateWindow,
  getClientIp,
  getPositiveInt,
  windowFor,
  type RateLimitRedis,
} from "./rate-limit.ts";

/* ------------------------- in-memory fake redis ------------------------- */

function fakeRedis(): RateLimitRedis & { store: Map<string, number>; ttls: Map<string, number> } {
  const store = new Map<string, number>();
  const ttls = new Map<string, number>();
  return {
    store,
    ttls,
    async incr(key: string) {
      const next = (store.get(key) ?? 0) + 1;
      store.set(key, next);
      return next;
    },
    async pexpire(key: string, ms: number) {
      ttls.set(key, ms);
      return 1;
    },
  };
}

const throwingRedis: RateLimitRedis = {
  async incr() {
    throw new Error("Upstash unreachable");
  },
  async pexpire() {
    throw new Error("Upstash unreachable");
  },
};

const CONFIG = { max: 3, windowMs: 60_000, prefix: "ratelimit:contact" };

/* ----------------------------- pure helpers ----------------------------- */

test("evaluateWindow: allowed up to and including max, blocked after", () => {
  const resetAt = 1_000_000;
  assert.equal(evaluateWindow(1, { max: 3 }, resetAt, 0).success, true);
  assert.equal(evaluateWindow(3, { max: 3 }, resetAt, 0).success, true);
  assert.equal(evaluateWindow(4, { max: 3 }, resetAt, 0).success, false);
  assert.equal(evaluateWindow(4, { max: 3 }, resetAt, 0).remaining, 0);
  assert.equal(evaluateWindow(1, { max: 3 }, resetAt, 0).remaining, 2);
  assert.equal(evaluateWindow(1, { max: 3 }, resetAt, 0).limit, 3);
});

test("evaluateWindow: retryAfterSeconds never negative", () => {
  assert.equal(evaluateWindow(9, { max: 3 }, 500, 10_000).retryAfterSeconds, 0);
  assert.equal(evaluateWindow(9, { max: 3 }, 11_000, 10_000).retryAfterSeconds, 1);
});

test("windowFor: stable key + correct reset boundary", () => {
  const { key, resetAt } = windowFor(123_456, 60_000, "p", "1.2.3.4");
  assert.equal(key, "p:1.2.3.4:2");
  assert.equal(resetAt, 180_000);
});

test("getPositiveInt: safe fallbacks", () => {
  assert.equal(getPositiveInt(undefined, 5), 5);
  assert.equal(getPositiveInt("", 5), 5);
  assert.equal(getPositiveInt("abc", 5), 5);
  assert.equal(getPositiveInt("0", 5), 5);
  assert.equal(getPositiveInt("-3", 5), 5);
  assert.equal(getPositiveInt("10", 5), 10);
  assert.equal(getPositiveInt("3.9", 5), 3);
});

test("getClientIp: trusted header precedence + unknown bucket", () => {
  const h = (init: Record<string, string>) => new Headers(init);
  assert.equal(getClientIp(h({ "x-vercel-forwarded-for": "9.9.9.9, 10.0.0.1" })), "9.9.9.9");
  assert.equal(getClientIp(h({ "x-real-ip": "8.8.8.8" })), "8.8.8.8");
  assert.equal(getClientIp(h({ "x-forwarded-for": "1.1.1.1, 2.2.2.2" })), "1.1.1.1");
  assert.equal(
    getClientIp(h({ "x-vercel-forwarded-for": "9.9.9.9", "x-real-ip": "8.8.8.8" })),
    "9.9.9.9",
  );
  assert.equal(getClientIp(h({})), "unknown");
  assert.equal(getClientIp(h({ "x-forwarded-for": "" })), "unknown");
});

/* ------------------------------ core logic ------------------------------ */

test("checkRateLimit: increments, sets TTL once on first hit, allows under limit", async () => {
  const redis = fakeRedis();
  const r1 = await checkRateLimit(redis, "ip", CONFIG, 0);
  assert.equal(r1.success, true);
  assert.equal(r1.remaining, 2);
  assert.equal(redis.ttls.get("ratelimit:contact:ip:0"), 60_000);

  await checkRateLimit(redis, "ip", CONFIG, 1);
  const r3 = await checkRateLimit(redis, "ip", CONFIG, 2);
  assert.equal(r3.success, true); // count == max
  const r4 = await checkRateLimit(redis, "ip", CONFIG, 3);
  assert.equal(r4.success, false); // count == max + 1
  // TTL set once (on first hit only)
  assert.equal(redis.ttls.size, 1);
});

test("checkRateLimit: separate identifiers + windows are independent", async () => {
  const redis = fakeRedis();
  await checkRateLimit(redis, "a", CONFIG, 0);
  await checkRateLimit(redis, "a", CONFIG, 0);
  const b = await checkRateLimit(redis, "b", CONFIG, 0);
  assert.equal(b.remaining, 2);
  const nextWindow = await checkRateLimit(redis, "a", CONFIG, 60_001);
  assert.equal(nextWindow.success, true); // fresh window
});

test("checkRateLimit: propagates store errors (caller fails safe)", async () => {
  await assert.rejects(() => checkRateLimit(throwingRedis, "ip", CONFIG, 0));
});

/* ------------------------------- fail safe ------------------------------ */

test("checkContactRateLimit: unconfigured + not required -> allowed", async () => {
  const r = await checkContactRateLimit("ip", 0, { configured: false, required: false });
  assert.equal(r.kind, "allowed");
});

test("checkContactRateLimit: unconfigured + required -> unavailable", async () => {
  const r = await checkContactRateLimit("ip", 0, { configured: false, required: true });
  assert.equal(r.kind, "unavailable");
});

test("checkContactRateLimit: allowed under limit", async () => {
  const redis = fakeRedis();
  const r = await checkContactRateLimit("ip", 0, { configured: true, redis, config: CONFIG });
  assert.equal(r.kind, "allowed");
});

test("checkContactRateLimit: limited when over max", async () => {
  const redis = fakeRedis();
  for (let i = 0; i < CONFIG.max; i++) {
    await checkContactRateLimit("ip", 0, { configured: true, redis, config: CONFIG });
  }
  const r = await checkContactRateLimit("ip", 0, { configured: true, redis, config: CONFIG });
  assert.equal(r.kind, "limited");
  if (r.kind === "limited") {
    assert.equal(r.result.success, false);
    assert.ok(r.result.retryAfterSeconds >= 1);
  }
});

test("checkContactRateLimit: service error -> unavailable (fail safe, no throw)", async () => {
  const r = await checkContactRateLimit("ip", 0, {
    configured: true,
    redis: throwingRedis,
    config: CONFIG,
  });
  assert.equal(r.kind, "unavailable");
});

test("checkContactRateLimit: distinct IPs are not conflated", async () => {
  const redis = fakeRedis();
  for (let i = 0; i < CONFIG.max; i++) {
    await checkContactRateLimit("1.1.1.1", 0, { configured: true, redis, config: CONFIG });
  }
  const other = await checkContactRateLimit("2.2.2.2", 0, { configured: true, redis, config: CONFIG });
  assert.equal(other.kind, "allowed");
});
