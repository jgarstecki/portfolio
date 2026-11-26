/* Placement history cards, from Figma (ORION – Logowanie 2239:22072). */
import iconArchive from './assets/d9dfc.svg'
import iconCheck from './assets/circle-check-big.svg'

type Placement = {
  school: string
  code: string
  from: string
  to: string
  current?: boolean
}

const placements: Placement[] = [
  { school: 'SP Polaris', code: '001 (POL)', from: '01.09.2026', to: 'obecnie', current: true },
  { school: 'SP Ursa', code: '076 (URS)', from: '15.09.2024', to: '30.06.2026' },
  { school: 'SP Andromeda', code: '045 (AND)', from: '01.09.2023', to: '14.09.2024' },
]

// `viewing` is the profile shown in the panel; `hot` is the code whose button is under the pointer
export default function ProfileCards({ viewing = '001 (POL)', hot = null }: { viewing?: string; hot?: string | null }) {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {placements.map((p) => {
        const shown = p.code === viewing
        return (
        <div
          key={p.code}
          className={`w-[652px] rounded-[8px] border bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors duration-300 ${
            shown ? 'border-[#737373]' : 'border-[#e5e5e5]'
          }`}
        >
          <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)_110px] gap-2">
            <div className="grid grid-cols-3 items-center gap-3">
              <p className="whitespace-nowrap text-[14px] leading-[20px] text-[#0a0a0a]">{p.school}</p>
              <p className="whitespace-nowrap text-[12px] leading-[16px] text-[#737373]">{p.code}</p>
              <span className="flex">
                {p.current ? (
                  <span className="flex items-center gap-1 rounded-[8px] bg-[#d1fae5] px-2 py-[2px]">
                    <span className="relative size-3">
                      <img alt="" src={iconCheck} className="absolute inset-[5.2%] block size-[89.6%] max-w-none" />
                    </span>
                    <span className="text-[12px] leading-[16px] text-[#047857]">Bieżący</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1 rounded-[8px] bg-[#f5f5f5] px-2 py-[2px]">
                    <span className="relative size-3">
                      <img alt="" src={iconArchive} className="absolute inset-0 block size-full max-w-none" />
                    </span>
                    <span className="text-[12px] leading-[16px] text-[#171717]">Historyczny</span>
                  </span>
                )}
              </span>
            </div>
            <div className="flex items-center gap-[2px] whitespace-nowrap pl-[14px] text-[12px] leading-[16px] text-[#737373]">
              <span>{p.from}</span>
              <span>–</span>
              <span>{p.to}</span>
            </div>
            <div
              data-view={p.code}
              className={`flex h-8 items-center justify-center self-center whitespace-nowrap rounded-[8px] px-3 py-[6px] text-[14px] font-medium leading-[20px] text-[#171717] transition-[background-color,opacity] duration-200 ${
                shown ? 'opacity-50' : ''
              } ${hot === p.code && !shown ? 'bg-[#e5e5e5]' : 'bg-[#f5f5f5]'}`}
            >
              {shown ? 'Wyświetlany' : 'Wyświetl'}
            </div>
          </div>
        </div>
        )
      })}
    </div>
  )
}
