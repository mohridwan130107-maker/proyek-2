import React from 'react'
import type { MascotId, MascotMood } from '../data/mascots'

interface MascotAvatarProps {
  id: MascotId
  size?: number
  mood?: MascotMood
  locked?: boolean
  className?: string
}

export const MascotAvatar: React.FC<MascotAvatarProps> = ({
  id,
  size = 84,
  mood = 'idle',
  locked = false,
  className = '',
}) => {
  const animateClass = locked
    ? 'opacity-45 grayscale contrast-75'
    : mood === 'cheering'
      ? 'animate-bounce'
      : 'animate-float-gentle'

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${animateClass} ${className}`}
      style={{ width: size, height: size }}
    >
      {id === 'pena' && <PenaSvg mood={mood} />}
      {id === 'klipi' && <KlipiSvg mood={mood} />}
      {id === 'selly' && <SellySvg mood={mood} />}
      {id === 'kanva' && <KanvaSvg mood={mood} />}
      {id === 'bara' && <BaraSvg mood={mood} />}
    </div>
  )
}

const PenaSvg: React.FC<{ mood: MascotMood }> = ({ mood }) => (
  <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
    <ellipse cx="60" cy="107" rx="30" ry="6" fill="#E5DEC9" />
    {/* Origami Owl Body */}
    <path
      d="M28 54 C26 30, 42 18, 60 20 C78 18, 94 30, 92 54 L94 84 C94 97, 78 103, 60 103 C42 103, 26 97, 26 84 Z"
      fill="#EFF6FF"
      stroke="#1F2421"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Ear tufts */}
    <path d="M31 32 L22 17 L43 24 Z" fill="#BFDBFE" stroke="#1F2421" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M89 32 L98 17 L77 24 Z" fill="#BFDBFE" stroke="#1F2421" strokeWidth="3.2" strokeLinejoin="round" />
    {/* Belly */}
    <path d="M40 72 C40 60, 80 60, 80 72 L78 96 C66 101, 54 101, 42 96 Z" fill="#DBEAFE" />
    {/* Scarf */}
    <path d="M31 62 Q60 72 89 62 L87 72 Q60 80 33 72 Z" fill="#2563EB" stroke="#1F2421" strokeWidth="3" />
    <path d="M72 68 L83 84 L73 86 L65 71 Z" fill="#1D4ED8" stroke="#1F2421" strokeWidth="2.6" strokeLinejoin="round" />
    {/* Eyes */}
    <g className="animate-blink">
      <circle cx="46" cy="46" r="10.5" fill="#FFFFFF" stroke="#1F2421" strokeWidth="3" />
      <circle cx="74" cy="46" r="10.5" fill="#FFFFFF" stroke="#1F2421" strokeWidth="3" />
      <circle cx="47" cy="46" r="4.5" fill="#1F2421" />
      <circle cx="75" cy="46" r="4.5" fill="#1F2421" />
      <circle cx="49" cy="44" r="1.7" fill="#FFFFFF" />
      <circle cx="77" cy="44" r="1.7" fill="#FFFFFF" />
    </g>
    {/* Beak */}
    <path d="M55 51 L65 51 L60 59 Z" fill="#F59E0B" stroke="#1F2421" strokeWidth="2.6" strokeLinejoin="round" />
    {/* Pencil in wing */}
    <g className={mood === 'cheering' ? 'animate-wave' : ''}>
      <path d="M87 64 L106 42 L112 47 L93 69 Z" fill="#FACC15" stroke="#1F2421" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M106 42 L113 38 L112 47 Z" fill="#FDE68A" stroke="#1F2421" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M84 68 L92 60 L96 65 L88 73 Z" fill="#93C5FD" stroke="#1F2421" strokeWidth="2.6" />
    </g>
    {/* Feet */}
    <path d="M46 102 L43 107 M50 102 L50 108 M70 102 L70 108 M74 102 L77 107" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
)

const KlipiSvg: React.FC<{ mood: MascotMood }> = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
    <ellipse cx="60" cy="108" rx="28" ry="5.5" fill="#E5DEC9" />
    {/* Sticky note behind */}
    <rect x="70" y="54" width="28" height="28" rx="4" transform="rotate(10 84 68)" fill="#FEF08A" stroke="#1F2421" strokeWidth="2.8" />
    <line x1="75" y1="64" x2="90" y2="67" stroke="#CA8A04" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="74" y1="71" x2="87" y2="73" stroke="#CA8A04" strokeWidth="2.2" strokeLinecap="round" />
    {/* Cute rounded mint paperclip character */}
    <path
      d="M42 86 V36 C42 21, 78 21, 78 36 V78 C78 90, 52 90, 52 78 V44 C52 36, 68 36, 68 44 V72"
      fill="none"
      stroke="#1F2421"
      strokeWidth="13"
      strokeLinecap="round"
    />
    <path
      d="M42 86 V36 C42 21, 78 21, 78 36 V78 C78 90, 52 90, 52 78 V44 C52 36, 68 36, 68 44 V72"
      fill="none"
      stroke="#34D399"
      strokeWidth="7.5"
      strokeLinecap="round"
    />
    {/* Eyes badge */}
    <rect x="37" y="42" width="46" height="24" rx="12" fill="#ECFDF5" stroke="#1F2421" strokeWidth="3" />
    <g className="animate-blink">
      <circle cx="50" cy="54" r="4" fill="#1F2421" />
      <circle cx="70" cy="54" r="4" fill="#1F2421" />
      <circle cx="51.3" cy="52.5" r="1.4" fill="#FFFFFF" />
      <circle cx="71.3" cy="52.5" r="1.4" fill="#FFFFFF" />
    </g>
    <path d="M56 59 Q60 63 64 59" fill="none" stroke="#1F2421" strokeWidth="2.4" strokeLinecap="round" />
    {/* Waving arm */}
    <path d="M36 62 Q22 54 20 42" fill="none" stroke="#1F2421" strokeWidth="3.5" strokeLinecap="round" className="animate-wave" />
    <circle cx="20" cy="40" r="4.5" fill="#34D399" stroke="#1F2421" strokeWidth="2.5" className="animate-wave" />
    {/* Tiny sneakers */}
    <path d="M40 94 H52 C55 94, 56 102, 52 103 H39 C36 103, 37 94, 40 94 Z" fill="#FFFFFF" stroke="#1F2421" strokeWidth="2.8" />
    <path d="M66 94 H78 C81 94, 82 102, 78 103 H65 C62 103, 63 94, 66 94 Z" fill="#FFFFFF" stroke="#1F2421" strokeWidth="2.8" />
  </svg>
)

const SellySvg: React.FC<{ mood: MascotMood }> = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
    <ellipse cx="60" cy="108" rx="32" ry="6" fill="#E5DEC9" />
    {/* Tail */}
    <path d="M84 90 Q106 86 102 65" fill="none" stroke="#1F2421" strokeWidth="9" strokeLinecap="round" />
    <path d="M84 90 Q106 86 102 65" fill="none" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" />
    {/* Cat Ears */}
    <path d="M32 42 L28 18 L50 30 Z" fill="#FDE68A" stroke="#1F2421" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M88 42 L92 18 L70 30 Z" fill="#F59E0B" stroke="#1F2421" strokeWidth="3.2" strokeLinejoin="round" />
    {/* Head & Body */}
    <path
      d="M28 56 C28 32, 92 32, 92 56 L90 92 C90 100, 30 100, 30 92 Z"
      fill="#FFFBEB"
      stroke="#1F2421"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Calico patch */}
    <path d="M63 34 C78 34, 90 42, 90 54 C80 56, 68 50, 63 34 Z" fill="#F59E0B" opacity="0.85" />
    {/* Emerald vest */}
    <path d="M34 74 Q60 80 86 74 L87 95 Q60 100 33 95 Z" fill="#15803D" stroke="#1F2421" strokeWidth="3" />
    <path d="M55 76 L60 85 L65 76" fill="#FFFFFF" stroke="#1F2421" strokeWidth="2.4" strokeLinejoin="round" />
    {/* Glasses */}
    <g className="animate-blink">
      <circle cx="46" cy="54" r="9.5" fill="#FFFFFF" fillOpacity="0.7" stroke="#78350F" strokeWidth="3" />
      <circle cx="74" cy="54" r="9.5" fill="#FFFFFF" fillOpacity="0.7" stroke="#78350F" strokeWidth="3" />
      <line x1="55.5" y1="54" x2="64.5" y2="54" stroke="#78350F" strokeWidth="3" />
      <circle cx="46" cy="54" r="3.6" fill="#1F2421" />
      <circle cx="74" cy="54" r="3.6" fill="#1F2421" />
    </g>
    {/* Cute nose & smile */}
    <path d="M57 61 L63 61 L60 65 Z" fill="#FB7185" />
    <path d="M54 67 Q60 71 66 67" fill="none" stroke="#1F2421" strokeWidth="2.2" strokeLinecap="round" />
    {/* Mini Calculator */}
    <rect x="74" y="72" width="24" height="28" rx="4" fill="#E2E8F0" stroke="#1F2421" strokeWidth="2.6" />
    <rect x="78" y="76" width="16" height="6" rx="1.5" fill="#86EFAC" stroke="#1F2421" strokeWidth="1.5" />
    <circle cx="81" cy="88" r="1.7" fill="#1F2421" />
    <circle cx="86" cy="88" r="1.7" fill="#1F2421" />
    <circle cx="91" cy="88" r="1.7" fill="#1F2421" />
    <circle cx="81" cy="94" r="1.7" fill="#1F2421" />
    <circle cx="86" cy="94" r="1.7" fill="#1F2421" />
    <circle cx="91" cy="94" r="1.7" fill="#EA580C" />
  </svg>
)

const KanvaSvg: React.FC<{ mood: MascotMood }> = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
    <ellipse cx="60" cy="108" rx="32" ry="6" fill="#E5DEC9" />
    {/* Fluffy Fox Tail */}
    <path d="M78 92 C104 94, 112 68, 96 60 C86 66, 80 78, 78 92 Z" fill="#EA580C" stroke="#1F2421" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M96 60 C103 63, 105 70, 99 75 C94 71, 93 65, 96 60 Z" fill="#FFF7ED" />
    {/* Fox Ears */}
    <path d="M31 44 L25 17 L48 31 Z" fill="#EA580C" stroke="#1F2421" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M87 44 L93 17 L70 31 Z" fill="#EA580C" stroke="#1F2421" strokeWidth="3.2" strokeLinejoin="round" />
    {/* Fox Head & Body */}
    <path d="M27 56 C27 32, 91 32, 91 56 L88 94 C88 101, 30 101, 30 94 Z" fill="#FB923C" stroke="#1F2421" strokeWidth="3.5" />
    {/* Cheeks */}
    <path d="M28 58 Q46 54 59 68 Q72 54 90 58 L88 86 Q59 95 30 86 Z" fill="#FFF7ED" />
    {/* Artist Beret */}
    <ellipse cx="59" cy="28" rx="24" ry="9" transform="rotate(-8 59 28)" fill="#9333EA" stroke="#1F2421" strokeWidth="3" />
    <path d="M58 19 L61 13" stroke="#1F2421" strokeWidth="3" strokeLinecap="round" />
    {/* Eyes */}
    <g className="animate-blink">
      <circle cx="46" cy="52" r="4.2" fill="#1F2421" />
      <circle cx="72" cy="52" r="4.2" fill="#1F2421" />
      <circle cx="47.4" cy="50.5" r="1.5" fill="#FFFFFF" />
      <circle cx="73.4" cy="50.5" r="1.5" fill="#FFFFFF" />
    </g>
    {/* Nose */}
    <circle cx="59" cy="60" r="3.5" fill="#1F2421" />
    {/* Paintbrush */}
    <g className="animate-wave">
      <path d="M16 74 L38 56 L42 61 L20 79 Z" fill="#FDE047" stroke="#1F2421" strokeWidth="2.5" />
      <path d="M10 80 C8 74, 14 70, 19 75 L16 83 C13 84, 11 82, 10 80 Z" fill="#EC4899" stroke="#1F2421" strokeWidth="2.4" />
    </g>
  </svg>
)

const BaraSvg: React.FC<{ mood: MascotMood }> = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
    <ellipse cx="60" cy="108" rx="30" ry="6" fill="#E5DEC9" />
    {/* Heroic Cape */}
    <path d="M36 68 L22 98 L98 98 L84 68 Z" fill="#E11D48" stroke="#1F2421" strokeWidth="3" strokeLinejoin="round" />
    {/* Flame Spirit Outer */}
    <g className="animate-flame">
      <path
        d="M60 18 C75 34, 92 46, 90 72 C89 92, 76 102, 60 102 C44 102, 31 92, 30 72 C28 48, 44 38, 48 25 C52 32, 56 26, 60 18 Z"
        fill="#F97316"
        stroke="#1F2421"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      {/* Flame Inner */}
      <path
        d="M60 40 C70 50, 79 59, 78 76 C77 90, 69 96, 60 96 C51 96, 43 90, 42 76 C41 61, 51 52, 60 40 Z"
        fill="#FACC15"
      />
    </g>
    {/* Graduation Cap */}
    <path d="M36 27 L60 17 L84 27 L60 36 Z" fill="#1E293B" stroke="#1F2421" strokeWidth="2.8" strokeLinejoin="round" />
    <path d="M82 28 V38" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="82" cy="39" r="2.6" fill="#FACC15" />
    {/* Eyes */}
    <g className="animate-blink">
      <circle cx="50" cy="68" r="4.3" fill="#1F2421" />
      <circle cx="70" cy="68" r="4.3" fill="#1F2421" />
      <circle cx="51.4" cy="66.5" r="1.5" fill="#FFFFFF" />
      <circle cx="71.4" cy="66.5" r="1.5" fill="#FFFFFF" />
    </g>
    <path d="M54 76 Q60 82 66 76" fill="none" stroke="#1F2421" strokeWidth="2.8" strokeLinecap="round" />
    {/* Star Sparkle */}
    <path d="M96 38 L99 44 L105 45 L100 49 L101 55 L96 52 L91 55 L92 49 L87 45 L93 44 Z" fill="#FACC15" stroke="#1F2421" strokeWidth="1.8" />
  </svg>
)
