import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Music, Pause } from 'lucide-react'
import { weddingConfig, type Locale } from '../config/wedding'
import { useLocale } from '../lib/useLocale'

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale()
  return (
    <div
      className="fixed left-1/2 z-40 flex -translate-x-1/2 overflow-hidden rounded-full
                 border border-rose-line/70 bg-white/75 backdrop-blur-sm
                 shadow-[0_2px_8px_rgba(170,130,115,.18)]"
      style={{
        top: 'calc(env(safe-area-inset-top, 0px) + 12px)',
        marginLeft: 'min(calc(50vw - 56px), 224px)',
      }}
      role="group" aria-label="Language"
    >
      {weddingConfig.locales.map((l: Locale) => (
        <button
          key={l} type="button" onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={`px-3 py-1.5 text-[10px] uppercase tracking-wide-sm transition-colors ${
            locale === l ? 'bg-rose/85 text-white' : 'text-ink-soft hover:text-ink'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

export function MusicToggle({ enabled }: { enabled: boolean }) {
  const { t } = useLocale()
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    const a = audio.current
    if (a) a.volume = 0
  }, [])

  const toggle = async () => {
    const a = audio.current
    if (!a) return
    if (playing) {
      gsap.to(a, { volume: 0, duration: 0.9, ease: 'sine.out', onComplete: () => a.pause() })
      setPlaying(false)
      return
    }
    try {
      a.volume = 0
      await a.play()                       // only ever after a user gesture
      gsap.to(a, { volume: weddingConfig.music.volume, duration: 1.4, ease: 'sine.inOut' })
      setPlaying(true)
    } catch {
      setAvailable(false)
    }
  }

  if (!enabled) return null

  return (
    <>
      <audio ref={audio} src={weddingConfig.music.src} loop preload="none"
             onError={() => setAvailable(false)} />
      <button
        type="button" onClick={toggle}
        aria-label={t.music} aria-pressed={playing}
        title={available ? t.music : `${t.music} — audio file not found`}
        className="fixed left-1/2 z-40 grid size-10 -translate-x-1/2 place-items-center rounded-full
                   border border-rose-line/60 bg-white/75 text-ink-soft backdrop-blur-sm
                   shadow-[0_2px_10px_rgba(170,130,115,.22)] transition-colors hover:text-terracotta
                   disabled:opacity-45"
        style={{
          bottom: 'calc(env(safe-area-inset-bottom, 0px) + 18px)',
          marginLeft: 'min(calc(50vw - 36px), 244px)',
        }}
        disabled={!available}
      >
        {playing ? <Pause size={15} /> : <Music size={15} />}
      </button>
    </>
  )
}
