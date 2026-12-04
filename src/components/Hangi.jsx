import { useSeason } from "../lib/season";

const BODY = "#FF6B6E";
const DEEP = "#C22E34";
const FACE = "#FFF1F1";
const INK = "#2A0A0C";

export default function Hangi({ size = 96, mood = "happy", className = "", label }) {
  const hat = useSeason();
  const eyes =
    mood === "cheer" ? (
      <path d="M80 120c4-6 10-6 14 0M106 120c4-6 10-6 14 0" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
    ) : mood === "sad" ? (
      <>
        <circle cx="86" cy="120" r="6.5" fill={INK} />
        <circle cx="114" cy="120" r="6.5" fill={INK} />
        <path d="M78 108l12 4M122 108l-12 4" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      </>
    ) : (
      <>
        <circle cx="86" cy="118" r="7" fill={INK} />
        <circle cx="114" cy="118" r="7" fill={INK} />
        <circle cx="88" cy="116" r="2.2" fill="#fff" />
        <circle cx="116" cy="116" r="2.2" fill="#fff" />
      </>
    );
  const mouth =
    mood === "sad" ? (
      <path d="M90 142c6-5 14-5 20 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
    ) : mood === "cheer" ? (
      <path d="M88 134c8 10 16 10 24 0z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    ) : (
      <path d="M90 136c6 6 14 6 20 0" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
    );
  const arms =
    mood === "cheer" ? "M48 116c-12-6-16-18-12-28M152 116c12-6 16-18 12-28" : "M46 122c-12 4-16 14-14 22M154 122c12-6 18-16 16-26";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
    >
      <rect x="90" y="18" width="20" height="22" rx="10" fill={BODY} />
      <rect x="44" y="44" width="112" height="20" rx="10" fill={BODY} />
      <path d={arms} stroke={BODY} strokeWidth="10" fill="none" strokeLinecap="round" />
      <ellipse cx="80" cy="180" rx="14" ry="7" fill={DEEP} />
      <ellipse cx="120" cy="180" rx="14" ry="7" fill={DEEP} />
      <circle cx="100" cy="124" r="56" fill={BODY} />
      <circle cx="100" cy="124" r="40" fill={FACE} />
      {eyes}
      {mouth}
      <circle cx="74" cy="132" r="6" fill="#F472B6" opacity=".55" />
      <circle cx="126" cy="132" r="6" fill="#F472B6" opacity=".55" />
      {hat && (
        <g transform="rotate(-7 100 76) translate(0 9)">
          <path d="M52 50C52 26 76 8 108 6c16 0 30 8 38 22 4 8 6 16 6 22z" fill="#D12F3A" />
          <rect x="40" y="44" width="120" height="20" rx="10" fill="#FFFFFF" />
          <circle cx="146" cy="26" r="10" fill="#FFFFFF" />
        </g>
      )}
    </svg>
  );
}
