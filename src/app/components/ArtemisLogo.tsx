import { useId } from "react";

export function ArtemisIcon({ size = 40 }: { size?: number }) {
  const uid = useId();
  const g1 = `${uid}-g1`;
  const g2 = `${uid}-g2`;
  const g3 = `${uid}-g3`;

  // Equilateral triangle vertices
  // Top: (50,14), BL: (10,80), BR: (90,80)
  // Side midpoints used as ribbon endpoints:
  //   left-mid: (30,47), right-mid: (70,47), bottom-mid: (50,80)
  // Each of the 3 ribbon pieces wraps around ONE corner.
  // Z-order (back→front): piece3 (BR), piece2 (BL), piece1 (TOP)
  // This creates the interlocking over/under weave at each midpoint junction.

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* TOP piece: bright lilac → deep violet */}
        <linearGradient id={g1} x1="50" y1="14" x2="30" y2="47" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        {/* BL piece: medium purple → deep indigo */}
        <linearGradient id={g2} x1="30" y1="47" x2="50" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
        {/* BR piece: deep indigo → medium purple */}
        <linearGradient id={g3} x1="90" y1="80" x2="70" y2="47" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5B21B6" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>

      {/* Piece 3 — bottom-right corner (drawn first, sits behind) */}
      <path
        d="M 50 80 L 90 80 L 70 47"
        stroke={`url(#${g3})`}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Piece 2 — bottom-left corner (middle layer) */}
      <path
        d="M 30 47 L 10 80 L 50 80"
        stroke={`url(#${g2})`}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Piece 1 — top corner (drawn last, sits in front) */}
      <path
        d="M 30 47 L 50 14 L 70 47"
        stroke={`url(#${g1})`}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
