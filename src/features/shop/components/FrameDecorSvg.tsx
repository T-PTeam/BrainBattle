import type { FrameDecor } from '../utils/frames';

interface FrameDecorSvgProps {
  decor: FrameDecor;
  accent: string;
  border: string;
}

export function FrameDecorSvg({ decor, accent, border }: FrameDecorSvgProps) {
  const a = accent;
  const b = border;

  if (decor === 'ring') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="46" stroke={b} strokeWidth="2.5" />
        <circle
          cx="50"
          cy="50"
          r="41"
          stroke={a}
          strokeWidth="1"
          opacity="0.5"
        />
      </svg>
    );
  }

  if (decor === 'dots') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="42" stroke={b} strokeWidth="2" />
        <circle cx="50" cy="8" r="4" fill={a} />
        <circle cx="86" cy="28" r="3.5" fill={a} />
        <circle cx="86" cy="72" r="3.5" fill={a} />
        <circle cx="50" cy="92" r="4" fill={a} />
        <circle cx="14" cy="72" r="3.5" fill={a} />
        <circle cx="14" cy="28" r="3.5" fill={a} />
      </svg>
    );
  }

  if (decor === 'leaf') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="40" stroke={b} strokeWidth="2" />
        <path
          d="M50 6c10 10 14 20 14 28-8 0-18-4-28-14 8-8 16-12 28-14z"
          fill={a}
          opacity="0.9"
        />
        <path
          d="M50 94c-10-10-14-20-14-28 8 0 18 4 28 14-8 8-16 12-28 14z"
          fill={a}
          opacity="0.7"
        />
        <path d="M50 18v20M50 62v20" stroke={b} strokeWidth="1.5" />
      </svg>
    );
  }

  if (decor === 'moon') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="40" stroke={b} strokeWidth="2" />
        <path
          d="M68 18a28 28 0 1 0 0 64 22 22 0 0 1 0-64z"
          fill={a}
          opacity="0.85"
        />
        <circle cx="22" cy="30" r="2" fill={a} />
        <circle cx="18" cy="55" r="1.5" fill={a} />
        <circle cx="28" cy="78" r="2" fill={a} />
      </svg>
    );
  }

  if (decor === 'wave') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="40" stroke={b} strokeWidth="2" />
        <path
          d="M12 42c8-10 16 2 24-6s16 2 24-6 16 2 24-4"
          stroke={a}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M12 62c8-8 16 2 24-4s16 2 24-4 16 2 24-2"
          stroke={a}
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    );
  }

  if (decor === 'heart') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="40" stroke={b} strokeWidth="2" />
        <path
          d="M50 18c-4-8-16-8-16 2 0 6 6 10 16 18 10-8 16-12 16-18 0-10-12-10-16-2z"
          fill={a}
        />
        <path
          d="M18 58c4 2 8 0 12 2M70 58c4-2 8 0 12 2"
          stroke={a}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (decor === 'spark') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="40" stroke={b} strokeWidth="2" />
        <path d="M50 4l3 12-3 4-3-4zM50 80l3 12-3 4-3-4z" fill={a} />
        <path d="M4 50l12-3 4 3-4 3zM80 50l12-3 4 3-4 3z" fill={a} />
        <path d="M18 18l8 6-2 4-6-2zM74 74l8 6-2 4-6-2z" fill={a} />
        <path d="M74 18l-6 8-4-2 2-6zM18 74l-6 8-4-2 2-6z" fill={a} />
      </svg>
    );
  }

  if (decor === 'steel') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="46" stroke={b} strokeWidth="3" />
        <circle cx="50" cy="50" r="40" stroke={a} strokeWidth="1.5" />
        <circle
          cx="50"
          cy="50"
          r="36"
          stroke={b}
          strokeWidth="1"
          opacity="0.5"
        />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x = 50 + Math.cos(rad) * 43;
          const y = 50 + Math.sin(rad) * 43;
          return <circle key={deg} cx={x} cy={y} r="2" fill={a} />;
        })}
      </svg>
    );
  }

  if (decor === 'flame') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="38" stroke={b} strokeWidth="2.5" />
        <path
          d="M36 22c2-8 8-14 14-18 4 8 2 14-2 18 8-2 16 4 16 14 0 10-8 16-14 16s-14-6-14-16c0-4 0-8 0-14z"
          fill={a}
          opacity="0.95"
        />
        <path
          d="M22 70c6 4 10 2 14 6-2 6-8 10-14 8-4-2-4-10 0-14zM78 70c-6 4-10 2-14 6 2 6 8 10 14 8 4-2 4-10 0-14z"
          fill={a}
          opacity="0.75"
        />
      </svg>
    );
  }

  if (decor === 'wing') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="36" stroke={b} strokeWidth="2.5" />
        <path
          d="M14 30c-6 8-8 18-4 28 8-4 14-12 16-22-4-2-8-4-12-6zM86 30c6 8 8 18 4 28-8-4-14-12-16-22 4-2 8-4 12-6z"
          fill={a}
        />
        <path
          d="M10 55c4 10 12 16 20 18-2-8-8-14-14-18-2 0-4 0-6 0zM90 55c-4 10-12 16-20 18 2-8 8-14 14-18 2 0 4 0 6 0z"
          fill={a}
          opacity="0.7"
        />
      </svg>
    );
  }

  if (decor === 'horn') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="38" stroke={b} strokeWidth="2.5" />
        <path
          d="M28 34L16 8c10 6 16 16 18 26zM72 34L84 8c-10 6-16 16-18 26z"
          fill={a}
        />
        <path
          d="M22 70c4 8 10 12 16 14M78 70c-4 8-10 12-16 14"
          stroke={a}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (decor === 'petal') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="36" stroke={b} strokeWidth="2" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="50"
            cy="14"
            rx="8"
            ry="12"
            fill={a}
            opacity="0.85"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
      </svg>
    );
  }

  if (decor === 'shield') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="36" stroke={b} strokeWidth="2" />
        <path
          d="M50 4L86 18v28c0 22-16 36-36 46C30 82 14 68 14 46V18L50 4z"
          stroke={a}
          strokeWidth="3"
          fill={`${a}33`}
        />
        <path d="M50 16v52M34 34h32" stroke={a} strokeWidth="2" />
      </svg>
    );
  }

  if (decor === 'comet') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="38" stroke={b} strokeWidth="2" />
        <path d="M78 14L92 8l-4 14-8 2z" fill={a} />
        <path
          d="M74 20c-10 8-18 18-22 30"
          stroke={a}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.8"
        />
        <circle cx="48" cy="56" r="4" fill={a} />
        <circle cx="18" cy="70" r="2" fill={a} />
        <circle cx="30" cy="82" r="1.5" fill={a} />
      </svg>
    );
  }

  if (decor === 'crown') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="38" stroke={b} strokeWidth="2.5" />
        <path d="M22 28L34 12l16 14L66 12l12 16-4 8H26l-4-8z" fill={a} />
        <circle cx="34" cy="14" r="3" fill={b} />
        <circle cx="50" cy="10" r="3.5" fill={b} />
        <circle cx="66" cy="14" r="3" fill={b} />
        <rect x="26" y="34" width="48" height="6" rx="2" fill={a} />
      </svg>
    );
  }

  if (decor === 'halo') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle
          cx="50"
          cy="50"
          r="46"
          stroke={a}
          strokeWidth="3"
          opacity="0.5"
        />
        <circle cx="50" cy="50" r="42" stroke={b} strokeWidth="2.5" />
        <circle cx="50" cy="50" r="38" stroke={a} strokeWidth="1.5" />
        <path
          d="M20 20l6 6M80 20l-6 6M20 80l6-6M80 80l-6-6"
          stroke={a}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (decor === 'blade') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="36" stroke={b} strokeWidth="2" />
        <path d="M50 2l6 22H44L50 2zM50 98l6-22H44L50 98z" fill={a} />
        <path d="M2 50l22 6V44L2 50zM98 50l-22 6V44L98 50z" fill={a} />
        <circle
          cx="50"
          cy="50"
          r="40"
          stroke={a}
          strokeWidth="1"
          opacity="0.5"
        />
      </svg>
    );
  }

  if (decor === 'runes') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="42" stroke={b} strokeWidth="2" />
        <polygon
          points="50,8 90,30 90,70 50,92 10,70 10,30"
          stroke={a}
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M50 22v12M44 28h12M38 50h8M54 50h8M50 66v12"
          stroke={a}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (decor === 'burst') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="36" stroke={b} strokeWidth="2" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <path
            key={deg}
            d="M50 4l2 10-2 3-2-3z"
            fill={a}
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
      </svg>
    );
  }

  if (decor === 'classic') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle
          cx="50"
          cy="50"
          r="47"
          stroke={a}
          strokeWidth="2"
          opacity="0.45"
        />
        <circle cx="50" cy="50" r="43" stroke={b} strokeWidth="3" />
        <circle cx="50" cy="50" r="39" stroke={a} strokeWidth="1.5" />
        <circle cx="50" cy="8" r="3" fill={a} />
        <circle cx="92" cy="50" r="3" fill={a} />
        <circle cx="50" cy="92" r="3" fill={a} />
        <circle cx="8" cy="50" r="3" fill={a} />
      </svg>
    );
  }

  if (decor === 'aurora') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="38" stroke={b} strokeWidth="2.5" />
        <path
          d="M8 40c14-18 28-10 42-22 12 12 24 4 42 18"
          stroke={a}
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M10 58c16-12 30-4 40-14 14 10 28 2 40 16"
          stroke="#38bdf8"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M14 74c14-8 26 0 36-8 12 8 24 0 36 10"
          stroke="#a78bfa"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    );
  }

  if (decor === 'void') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle
          cx="50"
          cy="50"
          r="44"
          stroke={a}
          strokeWidth="2"
          opacity="0.4"
        />
        <circle cx="50" cy="50" r="40" stroke={b} strokeWidth="2.5" />
        <path
          d="M50 6c8 10 10 18 8 26-10-2-18-8-24-18 6-4 12-8 16-8z"
          fill={a}
        />
        <path
          d="M20 78c8-2 14 2 20 8-8 6-16 8-24 4 0-4 2-10 4-12zM80 78c-8-2-14 2-20 8 8 6 16 8 24 4 0-4-2-10-4-12z"
          fill={a}
          opacity="0.8"
        />
      </svg>
    );
  }

  if (decor === 'divine') {
    return (
      <svg viewBox="0 0 100 100" fill="none">
        <circle
          cx="50"
          cy="50"
          r="47"
          stroke="#fffbeb"
          strokeWidth="1.5"
          opacity="0.7"
        />
        <circle cx="50" cy="50" r="42" stroke={b} strokeWidth="2.5" />
        <circle
          cx="50"
          cy="50"
          r="38"
          stroke={a}
          strokeWidth="1.2"
          opacity="0.55"
          strokeDasharray="3 5"
        />
        <path d="M50 4l3 10h10l-8 6 3 10-8-6-8 6 3-10-8-6h10z" fill="#fef08a" />
        <path
          d="M50 4l2 7h7l-5.5 4 2 7-5.5-4-5.5 4 2-7-5.5-4h7z"
          fill="#fff"
          opacity="0.9"
        />
        <path
          d="M18 28c8-4 14-2 20 4-10 4-16 2-20-4zm64 0c-8-4-14-2-20 4 10 4 16 2 20-4z"
          fill="#fde68a"
          opacity="0.85"
        />
        <path
          d="M22 78c6 8 14 12 22 12s16-4 22-12c-8 4-14 6-22 6s-14-2-22-6z"
          fill={a}
          opacity="0.75"
        />
        <circle cx="18" cy="50" r="2.5" fill="#fff" />
        <circle cx="82" cy="50" r="2.5" fill="#fff" />
        <circle cx="32" cy="16" r="1.8" fill="#fef08a" />
        <circle cx="68" cy="16" r="1.8" fill="#fef08a" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" fill="none">
      <circle
        cx="50"
        cy="50"
        r="47"
        stroke={a}
        strokeWidth="1.5"
        opacity="0.5"
      />
      <circle cx="50" cy="50" r="43" stroke={b} strokeWidth="3" />
      <ellipse
        cx="50"
        cy="50"
        rx="48"
        ry="18"
        stroke={a}
        strokeWidth="2"
        transform="rotate(-25 50 50)"
      />
      <ellipse
        cx="50"
        cy="50"
        rx="48"
        ry="18"
        stroke="#22d3ee"
        strokeWidth="2"
        transform="rotate(35 50 50)"
        opacity="0.85"
      />
      <ellipse
        cx="50"
        cy="50"
        rx="48"
        ry="18"
        stroke="#f472b6"
        strokeWidth="1.8"
        transform="rotate(90 50 50)"
        opacity="0.8"
      />
      <circle cx="50" cy="8" r="3.5" fill={a} />
      <circle cx="86" cy="70" r="3" fill="#22d3ee" />
      <circle cx="14" cy="70" r="3" fill="#f472b6" />
      <circle cx="78" cy="24" r="2.5" fill="#a78bfa" />
      <circle cx="22" cy="24" r="2.5" fill="#fbbf24" />
    </svg>
  );
}
