import Image from "next/image";
import { cn } from "@/lib/utils";

interface PortraitProps {
  src: string | null;
  alt: string;
  priority?: boolean;
  className?: string;
}

export function Portrait({
  src,
  alt,
  priority = false,
  className,
}: PortraitProps) {
  const frameClass = cn(
    "relative aspect-[4/5] w-full overflow-hidden border border-line bg-surface",
    className,
  );

  if (src) {
    return (
      <div className={frameClass}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 90vw, 40vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="Professional photograph — coming soon"
      className={frameClass}
    >
      <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-[clamp(4rem,12vw,7rem)] font-bold tracking-tight text-muted">
          TI
        </span>
      </div>
      <div aria-hidden="true" className="absolute inset-x-5 bottom-14 h-px bg-line" />
      <p
        aria-hidden="true"
        className="absolute bottom-6 left-5 text-[11px] uppercase tracking-[0.2em] text-muted"
      >
        Photo coming soon
      </p>
    </div>
  );
}
