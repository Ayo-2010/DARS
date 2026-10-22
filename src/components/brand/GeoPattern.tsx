type GeoPatternProps = {
  variant?: "star" | "arch" | "dots" | "grid";
  className?: string;
  opacity?: number;
};

/**
 * Restrained geometric backgrounds. Kept as inline SVG so the pattern
 * inherits the surrounding colour and stays crisp at any size.
 */
export function GeoPattern({
  variant = "star",
  className = "",
  opacity = 0.1,
}: GeoPatternProps) {
  const id = `geo-${variant}`;

  return (
    <svg
      aria-hidden="true"
      className={`geo-pattern ${className}`.trim()}
      style={{ opacity }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {variant === "star" ? (
          <pattern id={id} width="92" height="92" patternUnits="userSpaceOnUse">
            <path
              d="M46 10 54 30 74 22 66 42 86 46 66 54 74 74 54 66 46 86 38 66 18 74 26 54 6 46 26 38 18 18 38 26Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <circle cx="46" cy="46" r="2.2" fill="currentColor" />
          </pattern>
        ) : null}

        {variant === "arch" ? (
          <pattern id={id} width="80" height="112" patternUnits="userSpaceOnUse">
            <path
              d="M8 112V52c0-18 14-32 32-32s32 14 32 32v60M24 112V56c0-10 7-18 16-18s16 8 16 18v56"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
            />
            <path d="M40 18v-10M34 13h12" stroke="currentColor" strokeWidth="0.8" />
          </pattern>
        ) : null}

        {variant === "dots" ? (
          <pattern id={id} width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.5" fill="currentColor" />
            <circle cx="18" cy="18" r="1" fill="currentColor" />
          </pattern>
        ) : null}

        {variant === "grid" ? (
          <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="0.7" />
            <path d="M24 20v8M20 24h8" stroke="currentColor" strokeWidth="0.7" />
          </pattern>
        ) : null}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
