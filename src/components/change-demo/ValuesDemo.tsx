/* Change 02 – the home page's values and courses, as they are live on change.edu.pl, laid out like the case
   study's still (1760 × 1588). Design and copy are the site's; the only addition is the page coming in. */
import { C, In, Page, Svg } from './kit'
import { NEXT, PREV } from './icons'
import relations from './assets/relations.webp'
import kids from './assets/kids.webp'
import teens from './assets/teens.webp'
import exams from './assets/exams.webp'

const COURSES = [
  { id: 'kids', img: kids, x: 73, grade: 'KLASY II-III SP', name: 'Brainy Kids', text: 'Raj dla najmłodszych. Tutaj uczymy się podstaw angielskiego jednocześnie inspirując się codziennymi zachwytami.' },
  { id: 'teens', img: teens, x: 624, grade: 'KLASY IV-VII SP', name: 'Brainy Teens', text: 'Kto powiedział, że zabawy nie można łączyć z ciężką nauką? A tak właśnie uczymy się najskuteczniej.' },
  { id: 'exams', img: exams, x: 1175, grade: 'VIII klasa SP, liceum, technikum', name: 'Brainy Exams', text: 'Dla lubiących wyzwania. Poziom umiejętności nie gra roli – liczy się zawziętość i wytrwałość' },
]

export default function ValuesDemo() {
  return (
    <Page
      label="The Change home page as it is live: the values section with the card for Relacje – an illustration of two people forming a heart, the phonetic line 'relationships' and the school's text – its pagination and arrows, then the three course cards, Brainy Kids, Teens and Exams, each with a photo of the school's students."
      w={1760}
      h={1588}
    >
      {/* values */}
      <In n={0} className="absolute left-[73px] top-[128px] w-[400px]">
        <h2 className="text-[40px] font-medium leading-[1.2]" style={{ color: C.text }}>
          Wartości którymi się kierujemy:
        </h2>
      </In>
      <In n={1} className="absolute left-[73px] top-[272px]">
        <span
          className="flex h-[48px] w-[220px] items-center justify-center gap-2 rounded-full text-[16px] font-medium"
          style={{ background: C.primary, color: C.white1, boxShadow: '0 8px 18px -6px rgba(57,162,241,0.55)' }}
        >
          Poznaj nas
          <Svg name="arrow" size={15} color={C.white1} />
        </span>
      </In>

      <In n={1} className="absolute left-[500px] top-[131px] flex h-[423px] w-[1186px] items-center gap-[52px] overflow-hidden rounded-[29px] px-[42px]" style={{ background: C.white3 }}>
        <img src={relations} alt="" className="h-[290px] w-[380px] shrink-0 object-contain" />
        <div className="flex flex-col">
          <h3 className="text-[47px] font-medium leading-[1.15]" style={{ color: C.primary }}>
            Relacje
          </h3>
          <span className="text-[20px] leading-[1.3]" style={{ color: C.textSecondary }}>
            relationships [rɪˈleɪ.ʃən.ʃɪp]
          </span>
          <p className="mt-[22px] text-[18.5px] leading-[1.49]" style={{ color: C.text }}>
            Nasza szkoła tworzy osobistą relację z uczniami, otwierając się na ich świat i pomagając w realizacji celów językowych. Minimalizujemy stres, pokazując, że błędy są wartościowe i zachęcając do wykorzystania zasobów. Budujemy
            relacje zarówno w grupie, jak i z rodzicami, oparte na zaufaniu i sympatii. Zapewniamy komfortowe, domowe wnętrza dla przyjaznej atmosfery nauki.
          </p>
        </div>
      </In>

      {/* pagination and arrows */}
      <In n={2} className="absolute left-[953px] top-[574px] flex items-center gap-[10px]">
        <span className="flex h-[48px] items-center gap-[12px] rounded-full px-[19px]" style={{ background: C.white2 }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className="block rounded-full" style={{ width: i === 1 ? 29 : 5, height: i === 1 ? 10 : 5, background: i === 1 ? C.primary : C.text }} />
          ))}
        </span>
        <span className="w-[14px]" />
        {[PREV, NEXT].map((d) => (
          <span key={d} className="flex size-[48px] items-center justify-center rounded-full" style={{ background: C.white2 }}>
            <svg width="48" height="48" viewBox="0 0 40 40" fill="none">
              <path d={d} fill={C.text} />
            </svg>
          </span>
        ))}
      </In>

      {/* courses */}
      {COURSES.map((c, i) => (
        <In key={c.id} n={3 + i} className="absolute top-[823px] h-[697px] w-[512px] overflow-hidden rounded-[29px]" style={{ left: c.x, background: C.white3 }}>
          <img src={c.img} alt="" className="h-[340px] w-full object-cover" />
          <div className="px-[39px] pt-[22px]">
            <span className="block text-[13px] leading-none" style={{ color: C.text }}>
              {c.grade}
            </span>
            <h3 className="mt-[10px] text-[47px] font-medium leading-[1.1]" style={{ color: C.primary }}>
              {c.name}
            </h3>
            <p className="mt-[14px] text-[18.5px] leading-[1.49]" style={{ color: C.text }}>
              {c.text}
            </p>
          </div>
          <span className="absolute bottom-[40px] right-[40px] flex size-[64px] items-center justify-center rounded-full" style={{ border: `2px solid ${C.primary}` }}>
            <Svg name="arrow" size={24} color={C.text} />
          </span>
        </In>
      ))}
    </Page>
  )
}
