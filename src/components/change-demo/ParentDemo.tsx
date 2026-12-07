/* Change 04 – "Coś dla rodzica…" from the course pages, as it is live on change.edu.pl, laid out like the case
   study's still (1760 × 700). Design, copy and icons are the site's; the only addition is the section coming in. */
import { C, In, Page, Svg } from './kit'
import type { IconName } from './icons'

const TILES: { icon: IconName; label: string }[] = [
  { icon: 'gym', label: 'Siłownie' },
  { icon: 'cafe', label: 'Kawiarnie' },
  { icon: 'mall', label: 'Galeria handlowa' },
  { icon: 'bakery', label: 'Piekarnie' },
  { icon: 'veg', label: 'Warzywniak' },
  { icon: 'park', label: 'Park miejski' },
]

export default function ParentDemo() {
  return (
    <Page
      label="The 'Coś dla rodzica…' section of a Change course page as it is live: a line about the neighbourhood, Bydgoskie Przedmieście, and what a parent can do during the lesson, next to six tiles – gyms, cafés, a shopping centre, bakeries, a greengrocer and the city park."
      w={1760}
      h={700}
    >
      <In n={0} className="absolute left-[73px] top-[160px]">
        <h2 className="text-[62px] font-medium leading-[1.15]" style={{ color: C.primary }}>
          Coś dla rodzica...
        </h2>
      </In>
      <In n={1} className="absolute left-[73px] top-[285px] w-[720px]">
        <p className="text-[18.5px] leading-[1.48]" style={{ color: C.text }}>
          W okolicy Change – na Bydgoskim Przedmieściu – znajduje się wiele lokali, w których możesz spędzić wolną chwilę. Może to możliwość na wprowadzenie nowej rutyny? W trakcie zajęć Twojego dziecka możesz pójść na siłownię,
          poczytać książkę w parku lub kawiarni oraz zrobić zakupy na następny tydzień.
        </p>
      </In>

      {TILES.map((t, i) => (
        <In
          key={t.label}
          n={2 + i}
          className="absolute flex h-[145px] w-[368px] items-center justify-center gap-[14px] rounded-[29px]"
          style={{ left: i % 2 ? 1318 : 931, top: 115 + Math.floor(i / 2) * 165, background: C.white3, boxShadow: '0 20px 40px -18px rgba(83,94,107,0.22)' }}
        >
          <Svg name={t.icon} size={44} />
          <span className="text-[20px]" style={{ color: C.text }}>
            {t.label}
          </span>
        </In>
      ))}
    </Page>
  )
}
