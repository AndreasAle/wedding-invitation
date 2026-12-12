import { useEffect, useState } from 'react'
import { LocaleProvider } from './lib/useLocale'
import Envelope from './components/Envelope'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Story from './components/Story'
import Pictures from './components/Pictures'
import Program from './components/Program'
import Accommodations from './components/Accommodations'
import DressCode from './components/DressCode'
import Venue from './components/Venue'
import Gifts from './components/Gifts'
import Faq from './components/Faq'
import Rsvp from './components/Rsvp'
import Closing from './components/Closing'
import { LanguageSwitcher, MusicToggle } from './components/FloatingControls'

export default function App() {
  const [opened, setOpened] = useState(false)

  /* Scrolling stays locked for the whole introduction. */
  useEffect(() => {
    if (opened) return
    document.documentElement.classList.add('no-scroll')
    document.body.classList.add('no-scroll')
    window.scrollTo(0, 0)
  }, [opened])

  return (
    <LocaleProvider>
      {!opened && <Envelope onDone={() => setOpened(true)} />}

      <div className="min-h-screen bg-[#EBD3CB] md:py-10">
      <main className="relative mx-auto w-full bg-blush md:max-w-[560px]
                       md:rounded-[26px] md:shadow-[0_18px_60px_rgba(150,110,95,.22)] md:overflow-hidden">
        <Hero started={opened} />
        <Countdown />
        <Story />
        <Pictures />
        <Program />
        <Accommodations />
        <DressCode />
        <Venue />
        <Gifts />
        <Faq />
        <Rsvp />
        <Closing />
      </main>
      </div>

      {opened && <LanguageSwitcher />}
      <MusicToggle enabled={opened} />
    </LocaleProvider>
  )
}
