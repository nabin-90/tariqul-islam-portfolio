# Local-only profile photo (development only)

Place the client's temporary development photograph here as:

```
Tariqul Islam pic.jpeg
```

(exact filename; `.jpeg` / `.jpg` / `.webp` / `.png` also accepted). Temporary
photo supplied for LOCAL DEVELOPMENT TESTING ONLY.

- LOCAL DEVELOPMENT ONLY. Never commit (gitignored). Never deploy.
- NOT for production. Replace with the client's original high-quality
  photograph before Vercel deployment.
- Served in development only via `/api/local-photo`. Production -> 404 +
  neutral portrait placeholder. `profile.image` stays `null` in production.
- `npm run dev` copies it from the source path if available (see
  `scripts/setup-local-assets.mjs`, `LOCAL_PHOTO_SOURCE`).

Image binaries in this directory are gitignored.
