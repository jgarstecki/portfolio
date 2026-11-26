/* Operations log cards, from Figma (ORION – Logowanie 2239:22112), made data-driven so each profile shows its own log. */
import iconMoveRight from './assets/b2b83.svg'
import iconConnector from './assets/log-connector.svg'
import iconPerson from './assets/mouse-pointer-click.svg'
import iconSystem from './assets/square-terminal.svg'

type Entry = {
  date: string
  time: string
  by: string
  title: string
  field?: string
  from: string[]
  to: string[]
}

const SYSTEM = 'System'

// Current profile – SP Polaris, from 30.06.2026 (transfer registered) onwards
export const polarisLog: Entry[] = [
  { date: '1.09.2026', time: '00:00:12', by: SYSTEM, title: 'Zmiana statusu', from: ['Nieaktywny'], to: ['Aktywny'] },
  { date: '27.08.2026', time: '14:22:05', by: 'Wiola Szyszko', title: 'Zmiana przypisania', from: ['SP Polaris', '3B (Zwykły)'], to: ['SP Polaris', '3A (Integracyjny)'] },
  {
    date: '30.06.2026',
    time: '12:44:10',
    by: 'Wiola Szyszko',
    title: 'Zmiana danych',
    field: 'Adres zamieszkania ojca',
    from: ['01-123 Warszawa, ul. Lazurowa 8'],
    to: ['01-165 Warszawa, ul. Żabia 2'],
  },
  { date: '30.06.2026', time: '12:41:37', by: 'Wiola Szyszko', title: 'Zmiana przypisania', from: ['SP Ursa', '2B (Specjalny)'], to: ['SP Polaris', '3B (Zwykły)'] },
]

// Past profile – SP Ursa, 15.09.2024 – 30.06.2026
export const ursaLog: Entry[] = [
  { date: '30.06.2026', time: '12:41:39', by: SYSTEM, title: 'Zmiana statusu', from: ['Aktywny'], to: ['Nieaktywny'] },
  { date: '30.06.2026', time: '12:41:37', by: 'Wiola Szyszko', title: 'Zmiana przypisania', from: ['SP Ursa', '2B (Specjalny)'], to: ['SP Polaris', '3B (Zwykły)'] },
  { date: '1.09.2025', time: '00:00:09', by: SYSTEM, title: 'Zmiana przypisania', from: ['SP Ursa', '1B (Specjalny)'], to: ['SP Ursa', '2B (Specjalny)'] },
  { date: '14.09.2024', time: '10:15:32', by: 'Teresa Malec', title: 'Zmiana przypisania', from: ['SP Andromeda', '1A (Zwykły)'], to: ['SP Ursa', '1B (Specjalny)'] },
]

function Value({ parts }: { parts: string[] }) {
  return (
    <div className="flex items-center gap-[10px] whitespace-nowrap text-[14px] leading-[20px] text-[#0a0a0a]">
      {parts.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
}

function Change({ from, to }: { from: string[]; to: string[] }) {
  return (
    <div className="flex items-center gap-5">
      <Value parts={from} />
      <img alt="" src={iconMoveRight} className="block size-4 shrink-0" />
      <Value parts={to} />
    </div>
  )
}

export default function OpsLog({ entries }: { entries: Entry[] }) {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {entries.map((e) => (
        <div
          key={`${e.date} ${e.time}`}
          className="w-[652px] overflow-clip rounded-[8px] border border-[#e5e5e5] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
        >
          <div className="grid grid-cols-[fit-content(100%)_minmax(0,1fr)_fit-content(100%)] grid-rows-[repeat(2,fit-content(100%))] gap-3">
            <div className="col-1 row-1 flex size-8 items-center justify-center rounded-[4px] border border-[#e5e5e5] bg-[#f5f5f5] p-2">
              <span className="relative size-4">
                <img alt="" src={e.by === SYSTEM ? iconSystem : iconPerson} className="absolute inset-[9.375%] block size-full max-w-none" />
              </span>
            </div>
            <p className="col-2 row-1 self-center whitespace-nowrap text-[14px] font-medium leading-[20px] text-[#0a0a0a]">{e.title}</p>
            <div className="col-3 row-1 flex items-center gap-1 self-stretch whitespace-nowrap text-[12px] font-medium leading-[16px] text-[#73717c]">
              <p>{e.date}</p>
              <p>•</p>
              <p>{e.time}</p>
              <p>•</p>
              <p>{e.by}</p>
            </div>
            <div className="relative col-1 row-2 self-stretch">
              <img alt="" src={iconConnector} className="absolute inset-0 block size-full max-w-none" />
            </div>
            <div className="col-2 row-2 flex w-[576px] flex-col items-start gap-1 self-start py-3">
              {e.field && <p className="whitespace-nowrap text-[14px] leading-[20px] text-[#737373]">{e.field}</p>}
              <Change from={e.from} to={e.to} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
