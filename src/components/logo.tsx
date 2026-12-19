/**
 * Palawan Collective — brand mark.
 *
 * Drawn as transparent vector artwork using `currentColor`, so one asset works
 * on navy, ivory, sand and photography: set the surrounding text colour and the
 * mark adapts. Scales cleanly from a 28px header mark to a full lockup.
 */

type LogoProps = {
  className?: string;
  /** Accessible label. Use an empty string when the mark is decorative. */
  title?: string;
};

/**
 * Renders the uploaded brand logo when one is set, otherwise falls back to the
 * drawn vector mark. The uploaded file keeps its own transparency and shape at
 * every size, so the same component works on ivory, navy and photography.
 */
export function BrandLogo({
  src,
  alt,
  size,
  variant = "wordmark",
  className = "",
}: {
  src?: string;
  alt: string;
  size: number;
  variant?: "mark" | "wordmark" | "lockup";
  className?: string;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        style={{ width: size, maxHeight: size * 1.25 }}
        className={`block object-contain ${className}`}
      />
    );
  }
  if (variant === "mark") {
    return <LogoMark className={className || "h-9 w-9"} title={alt} />;
  }
  return <LogoWordmark className={className || "h-[30px] w-auto"} title={alt} />;
}

const titleMarkup = (title?: string) =>
  title ? <title>{title}</title> : <title>Palawan Collective</title>;

/** Stippled sea turtle with a spiral shell. */
export function LogoMark({ className = "", title }: LogoProps) {
  return (
    <svg
      viewBox="42 58 196 152"
      role="img"
      aria-label={title ?? "Palawan Collective"}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {titleMarkup(title)}

      {/* shell outline */}
      <ellipse
        cx="130"
        cy="128"
        rx="72"
        ry="54"
        transform="rotate(-18 130 128)"
        strokeDasharray="0 10"
        strokeWidth="6"
      />

      {/* shell spiral */}
      <path
        d="M132 128c0-8 12-12 17-5 6 8-2 17-12 17-13 0-22-11-22-23 0-16 13-28 29-28 20 0 34 16 34 35 0 23-19 41-42 41-26 0-47-21-47-48"
        strokeDasharray="0 10"
        strokeWidth="5"
      />

      {/* head + neck */}
      <path
        d="M195 82c9-8 22-11 29-4 7 6 3 16-5 20-7 4-16 3-22-1"
        strokeDasharray="0 8"
        strokeWidth="5.4"
      />
      <path d="M186 92c4-4 10-6 15-4" strokeDasharray="0 7" strokeWidth="4" />
      <circle cx="215" cy="82" r="3.4" fill="currentColor" stroke="none" />

      {/* front-right flipper */}
      <path
        d="M188 140c18 5 35 18 41 33 4 9-2 14-10 11-13-5-28-16-39-28"
        strokeDasharray="0 10"
        strokeWidth="5.4"
      />
      {/* front-left flipper */}
      <path
        d="M92 87c-13-11-27-17-36-13-8 3-8 12-2 18 8 8 22 13 33 13"
        strokeDasharray="0 10"
        strokeWidth="5.4"
      />
      {/* rear-left flipper */}
      <path
        d="M91 176c-11 11-22 20-29 20-8 0-11-7-7-14 5-9 16-18 26-23"
        strokeDasharray="0 10"
        strokeWidth="5.4"
      />
      {/* rear-right flipper */}
      <path
        d="M172 178c8 12 17 24 24 27 7 3 11-2 9-10-2-11-10-23-19-32"
        strokeDasharray="0 10"
        strokeWidth="5.4"
      />

      {/* shell texture */}
      <path
        d="M77 112c7-8 16-12 22-11M83 142c8-8 17-12 24-11M141 78c8-4 18-5 26-2"
        strokeDasharray="0 7"
        strokeWidth="3.5"
        opacity="0.8"
      />
    </svg>
  );
}

/** Full lockup: turtle above the wordmark. */
export function Logo({ className = "", title }: LogoProps) {
  return (
    <span
      role="img"
      aria-label={title ?? "Palawan Collective"}
      className={`inline-flex flex-col items-center ${className}`}
    >
      <span aria-hidden="true" className="flex w-full justify-center">
        <LogoMark className="h-auto w-[76%]" title="" />
      </span>
      <svg viewBox="20 -4 214 68" className="w-full" aria-hidden="true">
        <text
          x="127"
          y="26"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="'Jost', sans-serif"
          fontSize="26"
          fontWeight="600"
          letterSpacing="5"
        >
          PALAWAN
        </text>
        <text
          x="127"
          y="50"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="'Jost', sans-serif"
          fontSize="14"
          fontWeight="400"
          letterSpacing="6"
        >
          COLLECTIVE
        </text>
      </svg>
    </span>
  );
}

/** Wordmark only, for compact bars. */
export function LogoWordmark({ className = "", title }: LogoProps) {
  return (
    <svg
      viewBox="0 -6 180 52"
      role="img"
      aria-label={title ?? "Palawan Collective"}
      className={className}
    >
      {titleMarkup(title)}
      <text
        x="0"
        y="22"
        fill="currentColor"
        fontFamily="'Jost', sans-serif"
        fontSize="26"
        fontWeight="600"
        letterSpacing="5"
      >
        PALAWAN
      </text>
      <text
        x="2"
        y="41"
        fill="currentColor"
        fontFamily="'Jost', sans-serif"
        fontSize="13"
        fontWeight="400"
        letterSpacing="6"
      >
        COLLECTIVE
      </text>
    </svg>
  );
}
