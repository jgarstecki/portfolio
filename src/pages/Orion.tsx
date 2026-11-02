import CaseStudyLayout from '../components/CaseStudyLayout'
import CaseStudySection from '../components/CaseStudySection'
import { works } from '../data/works'
import glow from '../assets/icons/glow-orion.svg'
import cover from '../assets/images/orion-hero.webp'
import img01 from '../assets/images/orion-01.webp'
import img02a from '../assets/images/orion-02a.webp'
import img02b from '../assets/images/orion-02b.webp'
import img03 from '../assets/images/orion-03.webp'
import img04 from '../assets/images/orion-04.webp'

const data = works.find((w) => w.slug === 'orion')!

export default function Orion() {
  return (
    <CaseStudyLayout
      slug="orion"
      eyebrow="Orion"
      heading={data.title}
      meta="UX/UI lead · Freelance · two designers and a developer · 11 months, ongoing · Web app, five user roles"
      glow={glow}
      cover={cover}
      heroShadow
      coverAspect="1800 / 1125"
      context="A network of three homeschooling schools – each little more than an exam room, since children learn at home and come in only to be examined by contracted teachers. Behind it sit student statuses, cooperatives, exams and individual learning needs, and the state subsidies that depend on all of them. Until Orion, it lived in spreadsheets kept by a few people."
      problem="Five user roles, processes regulated by time and by law, and requirements that were never written down – part of the job was helping the client find out what they needed. Answers often changed between conversations, so every flow had to be re-checked rather than signed off once. And a misregistered child costs a school money, which in a spreadsheet nobody notices for months."
      did="Designed the MVP – 300+ screens – in six months, then the exam system, and ran the discovery workshops for the individual-learning module now in design. Along the way: the automated emails, QA on the MVP and the design system behind it all."
      outcome="The MVP landed on its deadline, built for a network growing from about 300 students to about 800. Launch waits on the client's data migration. When a new project manager walked through the whole design, the logic held – his questions were all about understanding it."
      retro="Most of the design debt traces back to requirements that kept moving. I tried to give the work some structure – a board, a requirements list – but it couldn't hold without someone whose job that was. Some simplifications were deliberate, the MVP of the MVP, to make the deadlines. Now there's a project manager, and the next module starts on firmer ground: before design began, I estimated six months against an expected two, and spent the month after the workshops checking answers that didn't add up."
      disclaimer="All student names and records shown are fictional. The profile photo is AI-generated. Prototypes were built with Claude Code from my designs."
    >
      <CaseStudySection
        index="01"
        total="04"
        title="Friction where a mistake costs money"
        body={[
          "A student can be active in one branch and archived in another, and moving a child between branches changes what the school reports to the government. So the profile shows both at once – the status here, and whether the student is active anywhere else – and changing a school is deliberately slower: you edit the whole placement. Every change, by a person or by the system, lands in the profile's log with who made it.",
          "That log isn't hypothetical. While we were designing it, the client found students who had been misregistered for a long time, unnoticed, because the record lived in a spreadsheet.",
          'The trade-off is more clicks on what used to be a single cell edit. Here, that is the point.',
        ]}
        figures={[
          {
            src: img01,
            caption: "Student profile – the status in this school next to the student's activity elsewhere in the network.",
          },
        ]}
      />
      <CaseStudySection
        index="02"
        total="04"
        title="An exam cycle where each stage fills the next"
        body={[
          'A homeschooled child can take the whole year\'s exams in the first month or leave them all to the last, and examiners are contracted for exam periods rather than employed. Nothing can be booked until someone knows how many examiner hours to buy. So I designed the exam cycle as a chain, where each stage produces what the next one needs:',
          'The trade-off: parents commit three months ahead, which is a lot to ask. In return, nobody contracts examiners on a guess, and nobody books a slot without an examiner behind it.',
        ]}
        steps={[
          {
            title: 'Declare',
            text: 'at the start of a three-month session, parents declare which month each of their children will take which subject.',
          },
          {
            title: 'Count',
            text: "the exam manager watches declarations come in per subject and month, and sees which families haven't declared yet.",
          },
          {
            title: 'Contract',
            text: 'declarations add up to a basket of hours per subject and month, and the manager contracts examiners to fill exactly those.',
          },
          {
            title: 'Book',
            text: "parents book actual slots within what they declared, what's been contracted and what the centre can hold.",
          },
          {
            title: 'Examine',
            text: 'examiners enter protocols and grades in their own view, parents and the school office see the results, and the next session starts the cycle again.',
          },
        ]}
        figures={[
          {
            src: img04,
            caption: 'The exam process mapped across roles and deadlines – parents, cooperatives, the exam manager and examiners.',
          },
          {
            src: img02a,
            caption: "A parent's declaration – subjects placed into months, with a running count against the session minimum.",
          },
        ]}
      />
      <CaseStudySection
        index="03"
        total="04"
        title="A calendar built around the trip"
        body="Stage four, from the parent's side. Exams can't be taken remotely, many families live far from the exam centre, and many send more than one child. The business set a fixed rule of one exam a day, so the calendar works with it: consecutive days are easy to pick, so a family travels to Warsaw once instead of three times, and every child's exams sit in one calendar. Each month counts how many declared exams are booked, so nothing slips past the session."
        figures={[
          {
            src: img02b,
            caption: 'Booking within a session – exam days, the subjects available on each, and progress against what was declared.',
          },
        ]}
      />
      <CaseStudySection
        index="04"
        total="04"
        title="Assigning students by the batch – and winning the argument for how"
        body={[
          'Recruitment brings students in by the batch, and the network was growing from about 300 to about 800. So assigning them is a guided sequence: pick the students, choose a school for each, then a division – integrated, regular or special – with capacity in view at the moment of choosing. It is slower than editing one row, on purpose: a full division or a wrong school shows up before saving rather than months later in a subsidy report.',
          'The team didn\'t agree on this flow at first. I built both versions as working prototypes with Claude Code, with a timer and a click counter, so the discussion could be about something you can use rather than imagine. After clicking through both, mine was the one that shipped. It was never a user test – just a better argument than a static frame.',
        ]}
        figures={[
          {
            src: img03,
            caption: 'Assigning a batch of students – school and division capacity visible at the moment of choosing.',
          },
        ]}
      />
    </CaseStudyLayout>
  )
}
