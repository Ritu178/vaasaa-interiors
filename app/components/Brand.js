import { useId } from "react";

// The NK Brain Booster brand: logo mark and examiner's stamp.
// The mark is "NK" with a red exam tick that shoots upward (the "boost").
// If you change the shapes here, change app/icon.svg and app/opengraph-image.js too.

export function Logo({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" fill="#ffe45c" />
      <path d="M10 36V12l17 24V12M37 12v24M54 12 38 26m6-5 11 15" fill="none" stroke="#14213d" strokeWidth="5" />
      <path d="m12 48 10 9 31-13m-10-2 10 2-4 9" fill="none" stroke="#c8231c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Stamp({ className = "" }) {
  const ring = useId(); // unique id, because the stamp appears more than once
  return (
    <svg className={`stamp ${className}`} viewBox="0 0 120 120" role="img" aria-label="NK Brain Booster, checked">
      <circle cx="60" cy="60" r="57" />
      <circle cx="60" cy="60" r="36" />
      <path id={ring} d="M60 14a46 46 0 1 1-.1 0" fill="none" stroke="none" />
      <text>
        <textPath href={`#${ring}`} textLength="286">NK BRAIN BOOSTER ★ CHECKED ★</textPath>
      </text>
      <path className="tick" d="m42 61 13 13 25-30" />
    </svg>
  );
}
