import React from 'react'
import { Check, Lock, Sparkles } from 'lucide-react'
import { MascotAvatar } from './MascotAvatar'
import { MASCOTS } from '../data/mascots'
import type { MascotId } from '../data/mascots'

interface MascotGalleryProps {
  currentLevel: number
  currentXp: number
  equippedMascot: MascotId
  onEquip: (id: MascotId) => void
}

export const MascotGallery: React.FC<MascotGalleryProps> = ({
  currentLevel,
  currentXp,
  equippedMascot,
  onEquip,
}) => {
  return (
    <div className="space-y-5 animate-pop-in">
      <div className="card-tactile rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-[#FFFDF7] to-[#FFF6E5]">
        <div className="space-y-1 text-center sm:text-left">
          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
            <Sparkles className="w-3 h-3" />
            Koleksi Pendamping Belajar
          </span>
          <h2 className="font-display text-2xl font-bold text-[#1F2421]">
            Maskot yang Tumbuh Bersama Levelmu
          </h2>
          <p className="text-xs sm:text-sm text-[#5E6661]">
            Naikkan level dengan menyelesaikan video & praktik modul. Maskot yang sudah terbuka bisa
            kamu pakai dan akan menyemangatimu di setiap sesi!
          </p>
        </div>
        <div className="shrink-0 rounded-2xl bg-white border-2 border-[#E5DEC9] px-4 py-2.5 text-center">
          <div className="text-[11px] font-bold text-[#5E6661]">Level Saat Ini</div>
          <div className="font-display text-2xl font-bold text-amber-700">
            Lv. {currentLevel} · {currentXp} XP
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MASCOTS.map((m) => {
          const unlocked = currentLevel >= m.requiredLevel
          const isEquipped = equippedMascot === m.id

          return (
            <div
              key={m.id}
              className={`rounded-3xl p-5 border-2 transition flex flex-col justify-between ${
                isEquipped
                  ? 'bg-white border-[#1F2421] shadow-[0_5px_0_#1F2421]'
                  : unlocked
                    ? 'bg-white border-[#E5DEC9] shadow-[0_4px_0_#E5DEC9]'
                    : 'bg-[#F3EDE0]/75 border-[#E5DEC9]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full text-white ${
                      unlocked ? m.badgeColor : 'bg-[#8E8777]'
                    }`}
                  >
                    Level {m.requiredLevel}
                  </span>
                  {isEquipped ? (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                      <Check className="w-3.5 h-3.5" />
                      Dipakai
                    </span>
                  ) : !unlocked ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#5E6661]">
                      <Lock className="w-3.5 h-3.5" />
                      Terkunci
                    </span>
                  ) : null}
                </div>

                <div
                  className={`rounded-2xl border-2 p-4 flex items-center justify-center mb-3 ${
                    unlocked ? `${m.accentBg} ${m.accentBorder}` : 'bg-[#EAE2D0] border-[#D6CDB8]'
                  }`}
                >
                  <MascotAvatar
                    id={m.id}
                    size={112}
                    mood={isEquipped ? 'cheering' : 'idle'}
                    locked={!unlocked}
                  />
                </div>

                <h3 className="font-display text-xl font-bold text-[#1F2421]">{m.name}</h3>
                <div className="text-xs font-bold text-[#5E6661]">{m.title}</div>
                <p className="text-xs text-[#5E6661] mt-2 leading-relaxed">{m.tagline}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#EFE8D8]">
                {unlocked ? (
                  <button
                    type="button"
                    disabled={isEquipped}
                    onClick={() => onEquip(m.id)}
                    className={`btn-tactile w-full py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition ${
                      isEquipped
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-default'
                        : 'bg-[#1F2421] text-white hover:bg-black'
                    }`}
                    style={!isEquipped ? { boxShadow: '0 4px 0 #000000' } : undefined}
                  >
                    {isEquipped ? 'Sedang Menemanimu' : `Pakai ${m.name}`}
                  </button>
                ) : (
                  <div className="rounded-xl bg-[#EAE2D0] px-3 py-2 text-center text-xs font-bold text-[#5E6661]">
                    🔒 {m.unlockHint}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
