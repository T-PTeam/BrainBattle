import { getSkinById } from '../utils/skins';
import { AvatarFrame } from '../styled-components/SkinAvatar.styles';

interface SkinAvatarProps {
  skinId: string;
  size?: number;
  framed?: boolean;
}

function NoviceSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#0f172a" />
      <circle cx="64" cy="58" r="28" fill="#334155" />
      <ellipse cx="64" cy="104" rx="36" ry="22" fill="#1e293b" />
      <circle cx="54" cy="56" r="5" fill="#38bdf8" />
      <circle cx="74" cy="56" r="5" fill="#38bdf8" />
      <path
        d="M52 72c6 8 18 8 24 0"
        stroke="#94a3b8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="64" cy="28" r="10" fill="#22d3ee" opacity="0.85" />
      <path
        d="M64 18v-8M58 22l-6-6M70 22l6-6"
        stroke="#67e8f9"
        strokeWidth="3"
      />
    </svg>
  );
}

function NinjaSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#1a1028" />
      <ellipse cx="64" cy="98" rx="34" ry="18" fill="#15101f" />
      <path
        d="M34 78c6 18 22 30 30 30s24-12 30-30c-8 8-20 12-30 12s-22-4-30-12z"
        fill="#2a2038"
      />
      <path
        d="M28 54c4-22 18-36 36-36s32 14 36 36c0 18-14 34-36 34S28 72 28 54z"
        fill="#2d2438"
      />
      <path
        d="M30 48c6-20 18-30 34-30s28 10 34 30c-4-2-12-4-18-4-4 8-10 12-16 12s-12-4-16-12c-6 0-14 2-18 4z"
        fill="#5b21b6"
      />
      <path
        d="M32 50c8-4 20-6 32-6s24 2 32 6c-2 10-14 18-32 18S34 60 32 50z"
        fill="#1f1528"
      />
      <path
        d="M28 52c8-14 22-22 36-22s28 8 36 22v8c-6-10-20-16-36-16S34 50 28 60v-8z"
        fill="#7c3aed"
      />
      <path
        d="M40 44c4-2 10-3 14-2 1 5-2 9-7 11-6 1-10-2-11-7 1-1 2-2 4-2zm34 0c2 0 3 1 4 2-1 5-5 8-11 7-5-2-8-6-7-11 4-1 10 0 14 2z"
        fill="#c4b5fd"
      />
      <circle cx="50" cy="52" r="5" fill="#22d3ee" />
      <circle cx="78" cy="52" r="5" fill="#22d3ee" />
      <circle cx="51.5" cy="50.5" r="1.6" fill="#ecfeff" />
      <circle cx="79.5" cy="50.5" r="1.6" fill="#ecfeff" />
      <path
        d="M46 66c6 6 14 9 18 9s12-3 18-9"
        stroke="#4c1d95"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M24 58c8 2 14 10 16 18-8-2-14-8-16-18zm80 0c-8 2-14 10-16 18 8-2 14-8 16-18z"
        fill="#6d28d9"
      />
      <path
        d="M58 34c2-6 8-10 14-8 2 8-2 14-8 16-4-2-7-5-6-8z"
        fill="#a78bfa"
      />
    </svg>
  );
}

function FoxSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#1a1028" />
      <path
        d="M30 70c8 24 24 36 34 36s26-12 34-36c-10 8-22 12-34 12s-24-4-34-12z"
        fill="#ea580c"
      />
      <path d="M28 52l18-28 18 20L46 70z" fill="#fb923c" />
      <path d="M100 52L82 24 64 44l18 26z" fill="#fb923c" />
      <ellipse cx="64" cy="68" rx="30" ry="28" fill="#f97316" />
      <ellipse cx="64" cy="78" rx="12" ry="10" fill="#ffedd5" />
      <circle cx="52" cy="64" r="5" fill="#111" />
      <circle cx="76" cy="64" r="5" fill="#111" />
      <ellipse cx="64" cy="74" rx="5" ry="3" fill="#111" />
    </svg>
  );
}

function CatSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#1a1028" />
      <path d="M34 48l14-26 14 18v20H34z" fill="#fbbf24" />
      <path d="M94 48L80 22 66 40v20h28z" fill="#fbbf24" />
      <ellipse cx="64" cy="70" rx="32" ry="30" fill="#f59e0b" />
      <circle cx="52" cy="66" r="5" fill="#111" />
      <circle cx="76" cy="66" r="5" fill="#111" />
      <ellipse cx="64" cy="78" rx="4" ry="3" fill="#111" />
      <path d="M40 72h12M76 72h12" stroke="#111" strokeWidth="2" />
    </svg>
  );
}

function GalaxySvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#020617" />
      <ellipse
        cx="64"
        cy="64"
        rx="48"
        ry="18"
        fill="none"
        stroke="#818cf8"
        strokeWidth="3"
        opacity="0.7"
        transform="rotate(-25 64 64)"
      />
      <ellipse
        cx="64"
        cy="64"
        rx="40"
        ry="12"
        fill="none"
        stroke="#c084fc"
        strokeWidth="2"
        opacity="0.8"
        transform="rotate(20 64 64)"
      />
      <circle cx="64" cy="64" r="14" fill="#a78bfa" />
      <circle cx="64" cy="64" r="8" fill="#ede9fe" />
      <circle cx="28" cy="36" r="2" fill="#fef08a" />
      <circle cx="96" cy="30" r="1.5" fill="#fff" />
      <circle cx="102" cy="78" r="2" fill="#67e8f9" />
      <circle cx="30" cy="90" r="1.5" fill="#fff" />
      <circle cx="80" cy="100" r="1.8" fill="#f9a8d4" />
    </svg>
  );
}

function BlackHoleSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#0a0a0f" />
      <circle
        cx="64"
        cy="64"
        r="42"
        fill="none"
        stroke="#f97316"
        strokeWidth="6"
      />
      <circle
        cx="64"
        cy="64"
        r="34"
        fill="none"
        stroke="#fb923c"
        strokeWidth="3"
      />
      <circle
        cx="64"
        cy="64"
        r="26"
        fill="none"
        stroke="#fdba74"
        strokeWidth="2"
      />
      <circle cx="64" cy="64" r="18" fill="#111827" />
      <circle cx="64" cy="64" r="12" fill="#000" />
      <path
        d="M20 58c18-8 36-4 48 2 14 8 28 6 40-2"
        stroke="#fbbf24"
        strokeWidth="2"
        opacity="0.7"
      />
    </svg>
  );
}

function ChronosSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#1e1b4b" />
      <circle
        cx="64"
        cy="64"
        r="36"
        fill="#312e81"
        stroke="#a5b4fc"
        strokeWidth="4"
      />
      <circle
        cx="64"
        cy="64"
        r="28"
        fill="#1e1b4b"
        stroke="#818cf8"
        strokeWidth="2"
      />
      <path
        d="M64 42v22l16 10"
        stroke="#e0e7ff"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="64" cy="64" r="4" fill="#c7d2fe" />
      <path
        d="M64 22v8M64 98v8M22 64h8M98 64h8"
        stroke="#6366f1"
        strokeWidth="3"
      />
      <path
        d="M34 34l6 6M88 34l-6 6M34 94l6-6M88 94l-6-6"
        stroke="#818cf8"
        strokeWidth="3"
      />
    </svg>
  );
}

function AbsoluteSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#042f2e" />
      <path d="M64 18L96 64 64 110 32 64z" fill="#2dd4bf" />
      <path d="M64 30L86 64 64 98 42 64z" fill="#99f6e4" />
      <path d="M64 40L78 64 64 88 50 64z" fill="#f0fdfa" />
      <circle cx="64" cy="64" r="6" fill="#ccfbf1" />
      <path
        d="M64 8v12M64 108v12M12 64h12M104 64h12"
        stroke="#5eead4"
        strokeWidth="2"
      />
    </svg>
  );
}

function SingularitySvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#0b0520" />
      <path
        d="M64 20c28 10 44 28 44 44s-16 34-44 44c-28-10-44-28-44-44s16-34 44-44z"
        fill="none"
        stroke="#c026d3"
        strokeWidth="3"
        opacity="0.55"
      />
      <path
        d="M24 64c12-22 28-34 40-34s28 12 40 34c-12 22-28 34-40 34S36 86 24 64z"
        fill="none"
        stroke="#e879f9"
        strokeWidth="2.5"
      />
      <path
        d="M38 48c10-14 18-18 26-18s16 4 26 18c-10 14-18 18-26 18s-16-4-26-18z"
        fill="#86198f"
        opacity="0.85"
      />
      <circle cx="64" cy="64" r="16" fill="#4a044e" />
      <circle cx="64" cy="64" r="9" fill="#fae8ff" />
      <circle cx="64" cy="64" r="4" fill="#fdf4ff" />
      <circle cx="40" cy="34" r="2" fill="#f0abfc" />
      <circle cx="92" cy="40" r="1.5" fill="#fff" />
      <circle cx="86" cy="92" r="2" fill="#e879f9" />
    </svg>
  );
}

function EternitySvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#111827" />
      <path
        d="M34 64c0-14 10-24 22-24 8 0 14 4 18 10 4-6 10-10 18-10 12 0 22 10 22 24s-10 24-22 24c-8 0-14-4-18-10-4 6-10 10-18 10-12 0-22-10-22-24z"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M38 64c0-11 8-19 18-19 6 0 11 3 14 8 3-5 8-8 14-8 10 0 18 8 18 19s-8 19-18 19c-6 0-11-3-14-8-3 5-8 8-14 8-10 0-18-8-18-19z"
        fill="none"
        stroke="#fde68a"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="52" cy="64" r="5" fill="#fef3c7" />
      <circle cx="76" cy="64" r="5" fill="#fef3c7" />
      <circle cx="64" cy="28" r="3" fill="#f59e0b" />
      <circle cx="64" cy="100" r="3" fill="#f59e0b" />
    </svg>
  );
}

function OblivionSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#0f0f14" />
      <ellipse cx="64" cy="78" rx="38" ry="28" fill="#1f2937" opacity="0.7" />
      <path
        d="M34 88c8 10 20 16 30 16s22-6 30-16c-10 4-20 6-30 6s-20-2-30-6z"
        fill="#111827"
      />
      <ellipse cx="64" cy="58" rx="26" ry="30" fill="#374151" opacity="0.55" />
      <ellipse cx="64" cy="54" rx="20" ry="24" fill="#4b5563" opacity="0.45" />
      <circle cx="54" cy="52" r="4" fill="#9ca3af" opacity="0.5" />
      <circle cx="74" cy="52" r="4" fill="#9ca3af" opacity="0.5" />
      <path
        d="M20 40c16 6 28 4 44-2 14-6 28-4 44 4"
        stroke="#6b7280"
        strokeWidth="8"
        opacity="0.35"
        strokeLinecap="round"
      />
      <path
        d="M18 56c18 8 32 6 46 0 16-6 30-4 46 6"
        stroke="#9ca3af"
        strokeWidth="10"
        opacity="0.25"
        strokeLinecap="round"
      />
      <path
        d="M22 72c14 6 28 4 42-2 16-6 28-2 42 6"
        stroke="#d1d5db"
        strokeWidth="7"
        opacity="0.2"
        strokeLinecap="round"
      />
      <circle cx="64" cy="54" r="3" fill="#e5e7eb" opacity="0.35" />
    </svg>
  );
}

function PrismSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#0c1222" />
      <path d="M64 18L104 98H24z" fill="#312e81" />
      <path d="M64 28L92 90H36z" fill="#6366f1" />
      <path d="M64 38L80 82H48z" fill="#c4b5fd" />
      <path d="M64 18L64 98" stroke="#e0e7ff" strokeWidth="2" opacity="0.7" />
      <path d="M40 70h48" stroke="#f9a8d4" strokeWidth="3" opacity="0.8" />
      <path d="M44 82h40" stroke="#67e8f9" strokeWidth="3" opacity="0.8" />
      <path d="M48 58h32" stroke="#fde68a" strokeWidth="2.5" opacity="0.85" />
      <circle cx="64" cy="52" r="4" fill="#fff" />
    </svg>
  );
}

function NovaSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#1c0a00" />
      <circle cx="64" cy="64" r="28" fill="#fb923c" opacity="0.35" />
      <circle cx="64" cy="64" r="18" fill="#fdba74" />
      <circle cx="64" cy="64" r="10" fill="#fff7ed" />
      <path
        d="M64 8v20M64 100v20M8 64h20M100 64h20M24 24l14 14M90 90l14 14M104 24L90 38M24 104l14-14"
        stroke="#f97316"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M64 28l4 20 20 4-20 4-4 20-4-20-20-4 20-4z" fill="#fbbf24" />
      <circle cx="30" cy="48" r="2" fill="#fdba74" />
      <circle cx="98" cy="72" r="2.5" fill="#fed7aa" />
      <circle cx="78" cy="28" r="1.5" fill="#fff" />
    </svg>
  );
}

function OmegaSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#020617" />
      <circle
        cx="64"
        cy="64"
        r="40"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="5"
      />
      <circle
        cx="64"
        cy="64"
        r="30"
        fill="none"
        stroke="#7dd3fc"
        strokeWidth="2.5"
        opacity="0.8"
      />
      <path
        d="M36 78c6 16 16 24 28 24s22-8 28-24"
        fill="none"
        stroke="#e0f2fe"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M42 74c5 12 12 18 22 18s17-6 22-18"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="64" cy="52" r="8" fill="#0ea5e9" />
      <circle cx="64" cy="52" r="3.5" fill="#e0f2fe" />
      <path
        d="M20 40h12M96 40h12M28 96h16M84 96h16"
        stroke="#0284c7"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArchonSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#1c1917" />
      <circle cx="64" cy="64" r="46" fill="#292524" />
      <circle
        cx="64"
        cy="64"
        r="38"
        fill="none"
        stroke="#fde68a"
        strokeWidth="3"
      />
      <circle
        cx="64"
        cy="64"
        r="28"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="2"
      />
      <ellipse cx="64" cy="64" rx="18" ry="22" fill="#fef3c7" />
      <ellipse cx="64" cy="64" rx="10" ry="14" fill="#78350f" />
      <circle cx="64" cy="64" r="5" fill="#fde68a" />
      <path
        d="M64 18l6 14H58l6-14zm0 92l6-14H58l6 14zM18 64l14 6V58l-14 6zm92 0l-14 6V58l14 6z"
        fill="#fbbf24"
      />
      <path
        d="M34 34l10 6-6 10M94 34l-10 6 6 10M34 94l10-6-6-10M94 94l-10-6 6-10"
        stroke="#fcd34d"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NexusSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#042f2e" />
      <circle cx="64" cy="64" r="10" fill="#5eead4" />
      <circle cx="64" cy="64" r="4" fill="#f0fdfa" />
      <ellipse
        cx="64"
        cy="64"
        rx="44"
        ry="16"
        fill="none"
        stroke="#2dd4bf"
        strokeWidth="3"
      />
      <ellipse
        cx="64"
        cy="64"
        rx="44"
        ry="16"
        fill="none"
        stroke="#67e8f9"
        strokeWidth="2.5"
        transform="rotate(60 64 64)"
      />
      <ellipse
        cx="64"
        cy="64"
        rx="44"
        ry="16"
        fill="none"
        stroke="#a78bfa"
        strokeWidth="2.5"
        transform="rotate(120 64 64)"
      />
      <circle cx="64" cy="28" r="4" fill="#99f6e4" />
      <circle cx="94" cy="82" r="4" fill="#c4b5fd" />
      <circle cx="34" cy="82" r="4" fill="#67e8f9" />
      <path
        d="M64 28v26M94 82l-22-12M34 82l22-12"
        stroke="#5eead4"
        strokeWidth="2"
        opacity="0.7"
      />
    </svg>
  );
}

function InfinitumSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#1e0533" />
      <circle cx="64" cy="64" r="52" fill="#2e1065" opacity="0.85" />
      <path
        d="M64 12L72 48l36 8-36 8-8 36-8-36-36-8 36-8z"
        fill="#c026d3"
        opacity="0.55"
      />
      <path d="M64 28L70 52l24 6-24 6-6 24-6-24-24-6 24-6z" fill="#e879f9" />
      <path d="M64 40L68 56l16 4-16 4-4 16-4-16-16-4 16-4z" fill="#f5d0fe" />
      <circle cx="64" cy="64" r="7" fill="#fdf4ff" />
      <path
        d="M64 8v16M64 104v16M8 64h16M104 64h16"
        stroke="#f0abfc"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M22 22l12 12M94 22l-12 12M22 106l12-12M94 106l-12-12"
        stroke="#a855f7"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="28" cy="64" r="3" fill="#67e8f9" />
      <circle cx="100" cy="64" r="3" fill="#fde68a" />
      <circle cx="64" cy="28" r="3" fill="#f9a8d4" />
      <circle cx="64" cy="100" r="3" fill="#c4b5fd" />
    </svg>
  );
}

function SeraphSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="srBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#422006" />
          <stop offset="100%" stopColor="#0c0a09" />
        </radialGradient>
        <radialGradient id="srEye" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="40%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#b45309" />
        </radialGradient>
        <linearGradient id="srFlame" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="40%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#9a3412" />
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="64" fill="url(#srBg)" />
      <circle
        cx="64"
        cy="64"
        r="54"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="1"
        opacity="0.25"
      />
      <path
        d="M64 10c8 18 8 30 0 44-8-14-8-26 0-44z"
        fill="url(#srFlame)"
        opacity="0.95"
      />
      <path
        d="M64 118c-8-18-8-30 0-44 8 14 8 26 0 44z"
        fill="url(#srFlame)"
        opacity="0.95"
      />
      <path
        d="M10 64c18-8 30-8 44 0-14 8-26 8-44 0z"
        fill="url(#srFlame)"
        opacity="0.9"
      />
      <path
        d="M118 64c-18 8-30 8-44 0 14-8 26-8 44 0z"
        fill="url(#srFlame)"
        opacity="0.9"
      />
      <path
        d="M26 26c16 2 26 10 32 24-16 2-26-4-32-24z"
        fill="#fef3c7"
        opacity="0.85"
      />
      <path
        d="M102 26c-16 2-26 10-32 24 16 2 26-4 32-24z"
        fill="#fef3c7"
        opacity="0.85"
      />
      <path
        d="M26 102c16-2 26-10 32-24-16-2-26 4-32 24z"
        fill="#fde68a"
        opacity="0.8"
      />
      <path
        d="M102 102c-16-2-26-10-32-24 16-2 26 4 32 24z"
        fill="#fde68a"
        opacity="0.8"
      />
      <circle
        cx="64"
        cy="64"
        r="28"
        fill="none"
        stroke="#fef08a"
        strokeWidth="3"
      />
      <circle
        cx="64"
        cy="64"
        r="22"
        fill="none"
        stroke="#fffbeb"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <circle cx="64" cy="64" r="16" fill="url(#srEye)" />
      <circle cx="64" cy="64" r="7" fill="#1c1917" />
      <circle cx="64" cy="64" r="3" fill="#fef08a" />
      <path
        d="M64 36v10M64 82v10M36 64h10M82 64h10"
        stroke="#fbbf24"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M44 44l7 7M77 44l-7 7M44 84l7-7M77 84l-7-7"
        stroke="#fde68a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="64" cy="18" r="2.5" fill="#fff" />
      <circle cx="64" cy="110" r="2.5" fill="#fff" />
      <circle cx="18" cy="64" r="2.5" fill="#fff" />
      <circle cx="110" cy="64" r="2.5" fill="#fff" />
      <circle cx="32" cy="32" r="1.8" fill="#fef08a" />
      <circle cx="96" cy="32" r="1.8" fill="#fef08a" />
      <circle cx="32" cy="96" r="1.8" fill="#fef08a" />
      <circle cx="96" cy="96" r="1.8" fill="#fef08a" />
      <path
        d="M64 24l10 22 22 10-22 10-10 38-10-38-22-10 22-10z"
        fill="#111827"
        stroke="#67e8f9"
        strokeWidth="2"
        opacity="0.92"
      />
      <path
        d="M64 36l6 16 16 6-16 6-6 22-6-22-16-6 16-6z"
        fill="#312e81"
        stroke="#f0abfc"
        strokeWidth="2"
      />
      <circle cx="64" cy="64" r="9" fill="#fdf4ff" />
      <circle cx="64" cy="64" r="4" fill="#ec4899" />
      <path
        d="M38 102l10-14M90 102L80 88M24 64h16M104 64H88"
        stroke="#22d3ee"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CosmicSystemSvg() {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M64 0A64 64 0 1 0 64 128A64 64 0 1 0 64 0Z" fill="#050b24" />
      <circle cx="18" cy="24" r="1.2" fill="#fff" />
      <circle cx="106" cy="16" r="1.4" fill="#c4b5fd" />
      <circle cx="14" cy="92" r="1.2" fill="#67e8f9" />
      <circle cx="114" cy="96" r="1.2" fill="#f0abfc" />
      <circle cx="42" cy="12" r="1" fill="#fef08a" />
      <circle cx="88" cy="116" r="1" fill="#fff" />
      <circle
        cx="64"
        cy="64"
        r="14"
        stroke="#fbbf24"
        strokeWidth="1"
        opacity="0.3"
      />
      <circle
        cx="64"
        cy="64"
        r="18"
        stroke="#818cf8"
        strokeWidth="0.8"
        strokeDasharray="2 4"
        opacity="0.45"
      />
      <circle
        cx="64"
        cy="64"
        r="22"
        stroke="#c4b5fd"
        strokeWidth="0.8"
        strokeDasharray="2 4"
        opacity="0.42"
      />
      <circle
        cx="64"
        cy="64"
        r="26"
        stroke="#67e8f9"
        strokeWidth="0.8"
        strokeDasharray="2 5"
        opacity="0.4"
      />
      <circle
        cx="64"
        cy="64"
        r="31"
        stroke="#f0abfc"
        strokeWidth="0.8"
        strokeDasharray="2 5"
        opacity="0.38"
      />
      <circle
        cx="64"
        cy="64"
        r="37"
        stroke="#fef08a"
        strokeWidth="0.8"
        strokeDasharray="2 6"
        opacity="0.36"
      />
      <circle
        cx="64"
        cy="64"
        r="43"
        stroke="#67e8f9"
        strokeWidth="0.8"
        strokeDasharray="2 6"
        opacity="0.34"
      />
      <circle
        cx="64"
        cy="64"
        r="49"
        stroke="#c4b5fd"
        strokeWidth="0.8"
        strokeDasharray="2 7"
        opacity="0.32"
      />
      <g>
        <circle cx="78" cy="64" r="2" fill="#a8a29e" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 64 64"
          to="360 64 64"
          dur="4s"
          calcMode="linear"
          repeatCount="indefinite"
        />
      </g>
      <g>
        <circle cx="82" cy="64" r="2.8" fill="#f59e0b" />
        <circle cx="83" cy="63" r="0.8" fill="#fde68a" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 64 64"
          to="360 64 64"
          dur="6s"
          calcMode="linear"
          repeatCount="indefinite"
        />
      </g>
      <g>
        <circle cx="86" cy="64" r="3" fill="#2563eb" />
        <path d="M84 63c2-1 4-1 5 0" stroke="#4ade80" strokeWidth="1" />
        <circle cx="87" cy="65" r="0.8" fill="#bfdbfe" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 64 64"
          to="360 64 64"
          dur="8s"
          calcMode="linear"
          repeatCount="indefinite"
        />
      </g>
      <g>
        <circle cx="90" cy="64" r="2.4" fill="#dc2626" />
        <circle cx="89" cy="63" r="0.7" fill="#fb923c" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 64 64"
          to="360 64 64"
          dur="10s"
          calcMode="linear"
          repeatCount="indefinite"
        />
      </g>
      <g>
        <circle cx="95" cy="64" r="4.2" fill="#d97706" />
        <path
          d="M91 63c2-1 6-1 8 0M92 66c2 1 5 1 7 0"
          stroke="#fef3c7"
          strokeWidth="0.8"
          opacity="0.75"
        />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 64 64"
          to="360 64 64"
          dur="15s"
          calcMode="linear"
          repeatCount="indefinite"
        />
      </g>
      <g>
        <ellipse
          cx="101"
          cy="64"
          rx="6"
          ry="2.2"
          stroke="#fef08a"
          strokeWidth="1.3"
          opacity="0.9"
        />
        <circle cx="101" cy="64" r="3.6" fill="#d6d3d1" />
        <path d="M99 63h4" stroke="#78716c" strokeWidth="0.8" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 64 64"
          to="360 64 64"
          dur="22s"
          calcMode="linear"
          repeatCount="indefinite"
        />
      </g>
      <g>
        <circle cx="107" cy="64" r="3.1" fill="#38bdf8" />
        <path d="M105 63c1 1 3 1 4 0" stroke="#bae6fd" strokeWidth="0.8" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 64 64"
          to="360 64 64"
          dur="35s"
          calcMode="linear"
          repeatCount="indefinite"
        />
      </g>
      <g>
        <circle cx="113" cy="64" r="3.1" fill="#1d4ed8" />
        <path d="M111 63c1 1 3 1 4 0" stroke="#93c5fd" strokeWidth="0.8" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 64 64"
          to="360 64 64"
          dur="50s"
          calcMode="linear"
          repeatCount="indefinite"
        />
      </g>
      <circle cx="64" cy="64" r="10" fill="#f59e0b" />
      <circle cx="64" cy="64" r="7" fill="#fbbf24" />
      <circle cx="61" cy="61" r="2.5" fill="#fff7ed" opacity="0.9" />
      <path
        d="M64 48v-5M64 80v5M48 64h-5M80 64h5M53 53l-4-4M75 75l4 4M75 53l4-4M53 75l-4 4"
        stroke="#fef08a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="64"
        cy="64"
        r="13"
        stroke="#fff7ed"
        strokeWidth="1"
        opacity="0.75"
      />
    </svg>
  );
}

type NewSkinKind =
  | 'morph'
  | 'eclipse'
  | 'leviathan'
  | 'relic'
  | 'dreamweaver'
  | 'aetherion'
  | 'solaris';

function NewSkinSvg({ kind }: { kind: NewSkinKind }) {
  if (kind === 'morph') {
    return (
      <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="64" cy="64" r="64" fill="#111827" />
        <path
          d="M64 14c18 12 26 28 20 44-4 12-12 22-20 30-8-8-16-18-20-30-6-16 2-32 20-44z"
          fill="#0f766e"
        />
        <path
          d="M64 14c-18 12-26 28-20 44 4 12 12 22 20 30"
          stroke="#67e8f9"
          strokeWidth="3"
        />
        <path
          d="M64 14c18 12 26 28 20 44-4 12-12 22-20 30"
          stroke="#f0abfc"
          strokeWidth="3"
        />
        <path
          d="M64 24v80M44 38c12 8 28 8 40 0M44 90c12-8 28-8 40 0"
          stroke="#fef08a"
          strokeWidth="2"
          opacity="0.85"
        />
        <circle cx="64" cy="64" r="12" fill="#fdf4ff" />
        <circle cx="64" cy="64" r="5" fill="#4c1d95" />
        <circle cx="28" cy="36" r="3" fill="#22d3ee" />
        <circle cx="100" cy="36" r="3" fill="#e879f9" />
        <circle cx="28" cy="92" r="3" fill="#e879f9" />
        <circle cx="100" cy="92" r="3" fill="#22d3ee" />
      </svg>
    );
  }

  if (kind === 'eclipse') {
    return (
      <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="64" cy="64" r="64" fill="#090b24" />
        <circle
          cx="64"
          cy="64"
          r="42"
          stroke="#818cf8"
          strokeWidth="2"
          opacity="0.55"
        />
        <circle
          cx="64"
          cy="64"
          r="32"
          stroke="#fbbf24"
          strokeWidth="3"
          strokeDasharray="4 7"
        />
        <circle
          cx="58"
          cy="58"
          r="23"
          fill="#020617"
          stroke="#fef08a"
          strokeWidth="3"
        />
        <circle cx="68" cy="52" r="23" fill="#090b24" />
        <path
          d="M64 12v14M64 102v14M12 64h14M102 64h14M27 27l10 10M91 91l10 10M101 27L91 37M27 101l10-10"
          stroke="#fbbf24"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="58" cy="58" r="5" fill="#fef08a" />
        <circle cx="30" cy="64" r="2.5" fill="#c4b5fd" />
        <circle cx="98" cy="64" r="2.5" fill="#c4b5fd" />
      </svg>
    );
  }

  if (kind === 'leviathan') {
    return (
      <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="64" cy="64" r="64" fill="#071c2b" />
        <path
          d="M64 20c14 8 24 22 24 38 0 24-10 40-24 50-14-10-24-26-24-50 0-16 10-30 24-38z"
          fill="#0e7490"
        />
        <path
          d="M44 48c-18-12-30-8-34 6 12-4 22 0 30 12M84 48c18-12 30-8 34 6-12-4-22 0-30 12"
          stroke="#67e8f9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M42 74c-18 2-28 12-28 24 12-8 24-8 38-2M86 74c18 2 28 12 28 24-12-8-24-8-38-2"
          stroke="#22d3ee"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M50 36l7-12 7 12 7-12 7 18H43l7-18z" fill="#67e8f9" />
        <ellipse
          cx="64"
          cy="62"
          rx="21"
          ry="25"
          fill="#164e63"
          stroke="#a5f3fc"
          strokeWidth="2"
        />
        <circle cx="54" cy="59" r="5" fill="#fef08a" />
        <circle cx="74" cy="59" r="5" fill="#fef08a" />
        <circle cx="54" cy="59" r="2" fill="#082f49" />
        <circle cx="74" cy="59" r="2" fill="#082f49" />
        <path
          d="M54 74c6 5 14 5 20 0"
          stroke="#a5f3fc"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === 'relic') {
    return (
      <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="64" cy="64" r="64" fill="#21140a" />
        <path
          d="M64 12l38 22v42l-38 40-38-40V34z"
          fill="#78350f"
          stroke="#fbbf24"
          strokeWidth="2"
        />
        <path
          d="M64 22l27 16v30L64 96 37 68V38z"
          fill="#451a03"
          stroke="#fde68a"
          strokeWidth="2"
        />
        <path
          d="M64 30l14 12-5 20 13 8-22 17-22-17 13-8-5-20z"
          fill="#f59e0b"
          opacity="0.7"
        />
        <path
          d="M64 36v48M45 49h38M47 72h34"
          stroke="#fffbeb"
          strokeWidth="2"
          opacity="0.8"
        />
        <circle cx="64" cy="58" r="9" fill="#fef08a" />
        <circle cx="64" cy="58" r="4" fill="#451a03" />
        <circle cx="28" cy="42" r="3" fill="#fde68a" />
        <circle cx="100" cy="42" r="3" fill="#fde68a" />
        <circle cx="28" cy="86" r="3" fill="#fbbf24" />
        <circle cx="100" cy="86" r="3" fill="#fbbf24" />
      </svg>
    );
  }

  if (kind === 'dreamweaver') {
    return (
      <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="64" cy="64" r="64" fill="#170b35" />
        <path
          d="M64 12c22 0 40 18 40 40 0 36-40 64-40 64S24 88 24 52c0-22 18-40 40-40z"
          fill="#4c1d95"
          opacity="0.7"
        />
        <path
          d="M64 22c16 0 29 13 29 29 0 26-29 46-29 46S35 77 35 51c0-16 13-29 29-29z"
          stroke="#e879f9"
          strokeWidth="3"
        />
        <path
          d="M64 34c10 0 18 8 18 18 0 16-18 28-18 28S46 68 46 52c0-10 8-18 18-18z"
          stroke="#67e8f9"
          strokeWidth="3"
        />
        <path
          d="M64 46c4 0 8 4 8 8 0 7-8 12-8 12s-8-5-8-12c0-4 4-8 8-8z"
          fill="#fef08a"
        />
        <path
          d="M64 8v12M64 108v12M8 64h12M108 64h12"
          stroke="#f9a8d4"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="30" cy="28" r="3" fill="#fef08a" />
        <circle cx="98" cy="28" r="3" fill="#67e8f9" />
        <circle cx="30" cy="100" r="3" fill="#67e8f9" />
        <circle cx="98" cy="100" r="3" fill="#fef08a" />
      </svg>
    );
  }

  if (kind === 'aetherion') {
    return (
      <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="64" cy="64" r="64" fill="#071a2f" />
        <path
          d="M64 58C42 46 26 28 28 12c18 4 32 18 36 38 4-20 18-34 36-38 2 16-14 34-36 46z"
          fill="#bae6fd"
          opacity="0.85"
        />
        <path
          d="M64 70c-22 12-38 30-36 46 18-4 32-18 36-38 4 20 18 34 36 38 2-16-14-34-36-46z"
          fill="#67e8f9"
          opacity="0.8"
        />
        <path
          d="M58 64C38 64 18 56 10 42c16-6 34 0 48 14-14-14-20-32-14-48 16 8 24 28 20 48 4-20 20-40 36-48 6 16 0 34-14 48 14-14 32-20 48-14-8 14-28 22-48 22z"
          fill="#e0f2fe"
          opacity="0.75"
        />
        <path d="M64 28l8 28 28 8-28 8-8 28-8-28-28-8 28-8z" fill="#fef08a" />
        <circle cx="64" cy="64" r="12" fill="#fffbeb" />
        <circle cx="64" cy="64" r="5" fill="#0284c7" />
        <circle cx="64" cy="12" r="3" fill="#fff" />
        <circle cx="64" cy="116" r="3" fill="#fff" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#301300" />
      <circle
        cx="64"
        cy="64"
        r="46"
        stroke="#f97316"
        strokeWidth="3"
        opacity="0.7"
      />
      <path
        d="M64 10l8 30 30 8-30 8-8 30-8-30-30-8 30-8z"
        fill="#f97316"
        opacity="0.45"
      />
      <path d="M64 20l5 22 22 5-22 5-5 22-5-22-22-5 22-5z" fill="#fbbf24" />
      <path d="M64 32l3 17 17 3-17 3-3 17-3-17-17-3 17-3z" fill="#fff7ed" />
      <circle cx="64" cy="52" r="10" fill="#fff" />
      <circle cx="64" cy="52" r="4" fill="#ea580c" />
      <path
        d="M64 84v28M44 90l-14 18M84 90l14 18M32 64H10M96 64h22"
        stroke="#fdba74"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="26" cy="28" r="3" fill="#fef08a" />
      <circle cx="102" cy="28" r="3" fill="#fef08a" />
      <circle cx="26" cy="100" r="3" fill="#fbbf24" />
      <circle cx="102" cy="100" r="3" fill="#fbbf24" />
    </svg>
  );
}

function NewShapesSvg({ skinId }: { skinId: string }) {
  return (
    <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="64" fill="#0b1026" />
      {skinId === 'morph' && (
        <>
          <path
            d="M42 20c22 14 22 28 0 42s-22 28 0 46M86 20c-22 14-22 28 0 42s22 28 0 46"
            stroke="#34d399"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M46 28h36M42 44h44M42 60h44M42 76h44M46 92h36"
            stroke="#a7f3d0"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="64" cy="20" r="7" fill="#22d3ee" />
          <circle cx="64" cy="108" r="7" fill="#a78bfa" />
          <circle cx="64" cy="64" r="9" fill="#f0fdfa" />
          <circle cx="64" cy="64" r="4" fill="#10b981" />
        </>
      )}
      {skinId === 'eclipse' && (
        <>
          <circle cx="64" cy="64" r="30" fill="#fef3c7" />
          <circle cx="76" cy="54" r="30" fill="#0b1026" />
          <path
            d="M64 16v12M64 100v12M16 64h12M100 64h12M30 30l8 8M90 90l8 8"
            stroke="#fbbf24"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="34" cy="48" r="2.5" fill="#67e8f9" />
          <circle cx="94" cy="36" r="2" fill="#f9a8d4" />
          <circle cx="90" cy="84" r="2.5" fill="#c4b5fd" />
          <path
            d="M36 82c12 8 32 10 50 0"
            stroke="#818cf8"
            strokeWidth="2"
            opacity="0.75"
          />
        </>
      )}
      {skinId === 'leviathan' && (
        <>
          <path
            d="M22 82c8-24 22-34 42-30 20 4 34-6 42-30"
            stroke="#22d3ee"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M18 94c14-12 26-12 38 0M72 94c12-12 24-12 38 0"
            stroke="#a78bfa"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="64" cy="54" r="22" fill="#164e63" />
          <circle cx="64" cy="54" r="15" fill="#cffafe" />
          <circle cx="64" cy="54" r="7" fill="#082f49" />
          <circle cx="64" cy="54" r="3" fill="#f0fdfa" />
          <path
            d="M42 34l-8-12M86 34l8-12M46 92l-10 12M82 92l10 12"
            stroke="#67e8f9"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}
      {skinId === 'relic' && (
        <>
          <path
            d="M64 14l38 22-8 56-30 22-30-22-8-56z"
            fill="#451a03"
            stroke="#fbbf24"
            strokeWidth="3"
          />
          <path d="M64 24l24 16-24 14-24-14z" fill="#f59e0b" />
          <path d="M40 56l24 14 24-14v26L64 98 40 82z" fill="#92400e" />
          <path d="M52 48l12 8 12-8-4 20-8 6-8-6z" fill="#fef3c7" />
          <circle cx="56" cy="62" r="3" fill="#111827" />
          <circle cx="72" cy="62" r="3" fill="#111827" />
          <path
            d="M54 76h20"
            stroke="#fef08a"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="64" cy="12" r="3" fill="#fef08a" />
          <circle cx="106" cy="64" r="3" fill="#f97316" />
          <circle cx="22" cy="64" r="3" fill="#f97316" />
        </>
      )}
      {skinId === 'dreamweaver' && (
        <>
          <path
            d="M64 20c26 0 38 18 28 34-7 12-25 10-28-2-3-12 12-20 22-12 12 10 2 34-22 42-24 8-48-8-42-30"
            stroke="#e879f9"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M24 30l80 68M104 30L24 98M64 18v92M18 64h92"
            stroke="#a78bfa"
            strokeWidth="1.5"
            opacity="0.55"
          />
          <circle cx="64" cy="64" r="8" fill="#fdf4ff" />
          <circle cx="64" cy="64" r="4" fill="#7c3aed" />
          <circle cx="28" cy="24" r="3" fill="#67e8f9" />
          <circle cx="100" cy="24" r="2" fill="#fef08a" />
          <circle cx="28" cy="104" r="2" fill="#fef08a" />
          <circle cx="100" cy="104" r="3" fill="#67e8f9" />
        </>
      )}
      {skinId === 'aetherion' && (
        <>
          <path
            d="M64 12l12 30 30 12-30 12-12 50-12-50-30-12 30-12z"
            fill="#fef3c7"
            opacity="0.9"
          />
          <path d="M64 24l7 24 24 6-24 6-7 34-7-34-24-6 24-6z" fill="#fde68a" />
          <path
            d="M32 42c-12 0-20 8-22 20 12 2 22-2 30-12M96 42c12 0 20 8 22 20-12 2-22-2-30-12"
            stroke="#67e8f9"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="64" cy="64" r="10" fill="#fff" />
          <circle cx="64" cy="64" r="4" fill="#f59e0b" />
          <circle cx="64" cy="8" r="3" fill="#fff" />
          <circle cx="64" cy="120" r="3" fill="#fff" />
        </>
      )}
      {skinId === 'solaris' && (
        <>
          <path
            d="M64 8l8 26 26-26-8 34 30-8-26 26 26 8-34 8 8 34-26-26-8 34-8-26-26 26 8-34-30 8 26-26-26-8 34-8-8-34 26 26z"
            fill="#312e81"
            stroke="#67e8f9"
            strokeWidth="2"
            strokeLinejoin="round"
            opacity="0.95"
          />
          <path
            d="M64 18l10 30 30 16-30 16-10 30-10-30-30-16 30-16z"
            fill="#0f172a"
            stroke="#c4b5fd"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M64 32l8 24 24 8-24 8-8 24-8-24-24-8 24-8z"
            fill="#7c3aed"
            stroke="#f0abfc"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="64" cy="64" r="13" fill="#fdf4ff" />
          <circle cx="64" cy="64" r="6" fill="#06b6d4" />
          <path
            d="M64 12v16M64 100v16M12 64h16M100 64h16"
            stroke="#fef08a"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="26" cy="26" r="3" fill="#f0abfc" />
          <circle cx="102" cy="26" r="3" fill="#67e8f9" />
          <circle cx="26" cy="102" r="3" fill="#67e8f9" />
          <circle cx="102" cy="102" r="3" fill="#f0abfc" />
        </>
      )}
    </svg>
  );
}

function renderArt(skinId: string) {
  if (skinId === 'novice') return <NoviceSvg />;
  if (skinId === 'ninja') return <NinjaSvg />;
  if (skinId === 'fox') return <FoxSvg />;
  if (skinId === 'cat') return <CatSvg />;
  if (skinId === 'galaxy') return <GalaxySvg />;
  if (skinId === 'blackhole') return <BlackHoleSvg />;
  if (skinId === 'chronos') return <ChronosSvg />;
  if (skinId === 'absolute') return <AbsoluteSvg />;
  if (skinId === 'singularity') return <SingularitySvg />;
  if (skinId === 'eternity') return <EternitySvg />;
  if (skinId === 'oblivion') return <OblivionSvg />;
  if (skinId === 'prism') return <PrismSvg />;
  if (skinId === 'nova') return <NovaSvg />;
  if (skinId === 'omega') return <OmegaSvg />;
  if (skinId === 'archon') return <ArchonSvg />;
  if (skinId === 'nexus') return <NexusSvg />;
  if (skinId === 'infinitum') return <InfinitumSvg />;
  if (skinId === 'seraph') return <SeraphSvg />;
  if (skinId === 'solaris') return <NewShapesSvg skinId="solaris" />;
  if (skinId === 'cosmic') return <CosmicSystemSvg />;
  if (
    skinId === 'morph' ||
    skinId === 'eclipse' ||
    skinId === 'leviathan' ||
    skinId === 'relic' ||
    skinId === 'dreamweaver' ||
    skinId === 'aetherion' ||
    skinId === 'solaris'
  ) {
    return <NewSkinSvg kind={skinId} />;
  }
  return null;
}

export function SkinAvatar({
  skinId,
  size = 48,
  framed = false,
}: SkinAvatarProps) {
  const skin = getSkinById(skinId);
  const art = renderArt(skinId);

  return (
    <AvatarFrame $size={size} $framed={framed}>
      {art ?? <span className="fallback">{skin.emoji}</span>}
    </AvatarFrame>
  );
}
