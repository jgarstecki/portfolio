/* Change 03 – the Brainy Kids course page, as it is live on change.edu.pl (/brainy_kids), laid out like the case
   study's still (1760 × 1178). Design, copy and icons are the site's; the only addition is the page coming in. */
import { C, In, Page, Svg } from './kit'
import type { IconName } from './icons'
import floor from './assets/floor.webp'

const FACTS: { icon: IconName; title: string; value: string; note?: string }[] = [
  { icon: 'age', title: 'Przedział wiekowy', value: 'klasy II-III SP' },
  { icon: 'time', title: 'Czas trwania', value: '60 min raz w tygodniu' },
  { icon: 'group', title: 'Ilość osób w grupie', value: 'od 3 do 6' },
  { icon: 'price', title: 'Cena', value: '50 – 70 zł', note: '(w zależności od ilości osób)' },
]

export default function CourseDemo() {
  return (
    <Page
      label="The Brainy Kids course page as it is live: the line 'Pracujemy z mózgiem, a nie z podręcznikiem…', a photo of two children lying on cushions, the course description and four facts – age group, lesson length, group size and price – then the buttons to get in touch or read the FAQ."
      w={1760}
      h={1178}
    >
      <In n={0} className="absolute left-[73px] top-[84px] w-[1040px]">
        <h2 className="text-[49px] font-medium leading-[1.18]" style={{ color: C.primary }}>
          Pracujemy z mózgiem, a nie z podręcznikiem, dostosowując materiały do potrzeb grupy.
        </h2>
      </In>

      <In n={1} className="absolute left-[73px] top-[317px]">
        <img src={floor} alt="" className="h-[788px] w-[729px] rounded-[24px] object-cover" />
      </In>

      <In n={2} className="absolute left-[957px] top-[266px] w-[730px]">
        <p className="text-[18.5px] leading-[1.48]" style={{ color: C.text }}>
          Na każdym spotkaniu zaskakujemy nowymi zadaniami rozwijającymi umiejętności językowe i ciekawość świata. Pracujemy metodą CLIL (Content and Language Integrated Learning), wykorzystując język angielski do poszerzania wiedzy o
          świecie w takich obszarach, jak: biologia, historia, geografia, sztuka i kultura. Wiemy, że kreatywna praca zespołowa nad realnymi sytuacjami i ciekawymi wyzwaniami projektowymi budzi chęć do nauki. Kameralna grupa umożliwia
          nauczycielowi przyjrzenie się deficytom językowym i dostosowanie zadań na bieżąco.
        </p>
      </In>

      {FACTS.map((f, i) => (
        <In
          key={f.title}
          n={3 + i}
          className="absolute flex h-[205px] w-[355px] flex-col rounded-[29px] px-[39px] pt-[44px]"
          style={{ left: i % 2 ? 1332 : 957, top: i < 2 ? 565 : 792, background: C.white3, boxShadow: '0 20px 40px -18px rgba(83,94,107,0.22)' }}
        >
          <Svg name={f.icon} size={44} />
          <span className="mt-[22px] text-[20px] leading-[1.2]" style={{ color: C.black }}>
            {f.title}
          </span>
          <span className="mt-[6px] flex items-baseline gap-2 text-[13.5px]" style={{ color: C.text }}>
            {f.value}
            {f.note && <span className="text-[11px]">{f.note}</span>}
          </span>
        </In>
      ))}

      <In n={7} className="absolute left-[957px] top-[1057px] flex gap-[20px]">
        <span
          className="flex h-[48px] w-[225px] items-center justify-center gap-[10px] rounded-full text-[16px] font-medium"
          style={{ background: C.primary, color: C.white1, boxShadow: '0 8px 18px -6px rgba(57,162,241,0.55)' }}
        >
          Skontaktuj się z nami
          <Svg name="phone" size={15} color={C.white1} />
        </span>
        <span className="flex h-[48px] w-[271px] items-center justify-center rounded-full text-[16px] font-medium" style={{ border: `2px solid ${C.primary}`, color: C.text }}>
          Najczęściej zadawane pytania
        </span>
      </In>
    </Page>
  )
}
