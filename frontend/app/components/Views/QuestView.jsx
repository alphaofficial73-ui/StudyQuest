'use client'

import { motion } from 'framer-motion'
import {
  Coffee, Heart, Trophy, Sunglasses, Moon, BookOpen, Users, Gamepad, Check, Sword,
} from 'pixelarticons/react'
import { useUser } from '../../contexts/UserContext'
import PixelCard from '../Pixel/PixelCard'
import PixelButton from '../Pixel/PixelButton'
import PixelBadge from '../Pixel/PixelBadge'
import TicTacToe from '../Pixel/TicTacToe'

const ACTIVITIES = [
  { id: 'run',       icon: Sword,       title: 'Lari / Jogging Ringan',  desc: '15-30 menit lari atau jogging',         xp: 8, tone: 'leaf'   },
  { id: 'gym',       icon: Trophy,      title: 'Gym / Workout',           desc: 'Sesi olahraga di gym atau home workout', xp: 10, tone: 'rose'   },
  { id: 'water',     icon: Coffee,      title: 'Minum 8 Gelas Air',       desc: 'Hidrasi cukup sepanjang hari',           xp: 5, tone: 'sky'    },
  { id: 'meal',      icon: Heart,       title: 'Makan Makanan Sehat',     desc: 'Sayur, buah, protein seimbang',          xp: 6, tone: 'leaf'   },
  { id: 'stretch',   icon: Sunglasses,  title: 'Stretching 5 Menit',      desc: 'Peregangan badan ringan',                xp: 4, tone: 'gold'   },
  { id: 'meditate',  icon: Moon,        title: 'Meditasi 5 Menit',        desc: 'Latihan napas / mindfulness',            xp: 5, tone: 'violet' },
  { id: 'sleep',     icon: Moon,        title: 'Tidur 7-8 Jam',           desc: 'Istirahat malam yang cukup',             xp: 7, tone: 'violet' },
  { id: 'read',      icon: BookOpen,    title: 'Baca Buku Non-Akademik',  desc: '20+ menit baca untuk hiburan',           xp: 5, tone: 'gold'   },
  { id: 'social',    icon: Users,       title: 'Quality Time',            desc: 'Bertemu teman atau keluarga',            xp: 6, tone: 'sky'    },
]

export default function QuestView() {
  const { todayActivities, todayKey, logDailyActivity, miniGames, recordMiniGame } = useUser()

  const completedToday = todayActivities.length
  const totalXPToday = ACTIVITIES
    .filter(a => todayActivities.includes(a.id))
    .reduce((s, a) => s + a.xp, 0)

  const tictactoeState = (miniGames || {}).tictactoe || {}
  const playedToday = tictactoeState.lastPlayedDate === todayKey

  return (
    <div className="space-y-6">
      <div>
        <PixelBadge tone="violet" size="sm">DAILY QUESTS</PixelBadge>
        <h1 className="font-title text-base text-ink-900 mt-3 mb-1 leading-relaxed">
          Mini-games & aktivitas harian
        </h1>
        <p className="font-pixel text-base text-ink-700 max-w-2xl leading-relaxed">
          Quest ringan untuk istirahat dari belajar. Bermain mini-game atau check-in aktivitas sehat
          untuk earn XP harian. Reset setiap hari jam 00:00.
        </p>
      </div>

      {/* Today summary */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <PixelCard tone="gold" size="sm">
          <p className="font-title text-[9px] uppercase text-ink-700 mb-1">Aktivitas Hari Ini</p>
          <p className="font-mono text-2xl tabular-nums text-ink-900 leading-none">
            {completedToday}<span className="text-ink-500 text-base">/{ACTIVITIES.length}</span>
          </p>
        </PixelCard>
        <PixelCard tone="gold" size="sm">
          <p className="font-title text-[9px] uppercase text-ink-700 mb-1">XP Earned Today</p>
          <p className="font-mono text-2xl tabular-nums text-ink-900 leading-none">+{totalXPToday}</p>
        </PixelCard>
        <PixelCard tone="gold" size="sm" className="col-span-2 md:col-span-1">
          <p className="font-title text-[9px] uppercase text-ink-700 mb-1">Mini-Game Today</p>
          <p className="font-pixel text-base text-ink-900 leading-tight">
            {playedToday ? `${tictactoeState.lastResult?.toUpperCase()} (cleared)` : 'Belum dimainkan'}
          </p>
        </PixelCard>
      </div>

      {/* Tic-Tac-Toe */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Gamepad className="w-4 h-4 text-ink-800" />
          <h2 className="font-title text-xs uppercase text-ink-800 tracking-wider">Tic-Tac-Toe</h2>
          <PixelBadge tone="dark" size="sm">VS COMPUTER</PixelBadge>
        </div>
        <PixelCard tone="parchment" size="md">
          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-5">
            <div>
              <TicTacToe
                alreadyPlayedToday={playedToday}
                onResult={(result, xp) => recordMiniGame('tictactoe', result, xp)}
              />
            </div>
            <div className="space-y-2">
              <p className="font-title text-[10px] uppercase text-ink-700 mb-2">Rewards</p>
              <RewardRow label="Menang" amount="+15 XP" tone="leaf" />
              <RewardRow label="Seri"   amount="+8 XP"  tone="gold" />
              <RewardRow label="Kalah"  amount="+3 XP"  tone="rose" />
              <p className="font-pixel text-sm text-ink-600 leading-relaxed pt-3 border-t-2 border-dashed border-ink-300">
                Kamu main sebagai <strong className="text-sky-deep">X</strong>. Coba taktik:
                ambil tengah kalau bisa, atau lock 2 sisi sebelum komputer.
              </p>
              <p className="font-pixel text-xs text-ink-500">
                Total kemenangan: <span className="font-mono">{tictactoeState.wins || 0}</span> ·
                seri: <span className="font-mono">{tictactoeState.draws || 0}</span> ·
                kalah: <span className="font-mono">{tictactoeState.losses || 0}</span>
              </p>
            </div>
          </div>
        </PixelCard>
      </section>

      {/* Activities */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Heart className="w-4 h-4 text-ink-800" />
          <h2 className="font-title text-xs uppercase text-ink-800 tracking-wider">Aktivitas Sehat</h2>
          <PixelBadge tone="dark" size="sm">DAILY CHECK-IN</PixelBadge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ACTIVITIES.map((act, i) => {
            const done = todayActivities.includes(act.id)
            const Icon = act.icon
            return (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.2 }}
              >
                <PixelCard tone={done ? 'leaf' : act.tone} size="sm" className={done ? 'opacity-90' : ''}>
                  <div className="flex items-start gap-3 mb-2">
                    <div className="flex-shrink-0 w-9 h-9 bg-parchment-50 border-2 border-ink-900 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-ink-900" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-[10px] uppercase text-ink-900 leading-tight">{act.title}</p>
                      <p className="font-pixel text-sm text-ink-700 mt-0.5 leading-snug">{act.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <PixelBadge tone={done ? 'dark' : 'gold'} size="sm">
                      +{act.xp} XP
                    </PixelBadge>
                    {done ? (
                      <PixelBadge tone="leaf" size="sm">
                        <Check className="w-2.5 h-2.5" /> Done
                      </PixelBadge>
                    ) : (
                      <PixelButton
                        size="sm"
                        variant="primary"
                        onClick={() => logDailyActivity(act.id, act.xp)}
                      >
                        Check-in
                      </PixelButton>
                    )}
                  </div>
                </PixelCard>
              </motion.div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

function RewardRow({ label, amount, tone }) {
  const tones = {
    leaf: 'text-leaf-deep',
    gold: 'text-gold-deep',
    rose: 'text-rose-deep',
  }
  return (
    <div className="flex items-center justify-between font-pixel">
      <span className="text-ink-800">{label}</span>
      <span className={`font-mono tabular-nums ${tones[tone]}`}>{amount}</span>
    </div>
  )
}
