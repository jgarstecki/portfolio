import { type CSSProperties, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import '../components/drifthub-demo/fonts/fonts.css'
import { C } from '../components/drifthub-demo/kit'
import { CARS, Card } from '../components/drifthub-demo/BrowseDemo'
import { CarCard } from '../components/drifthub-demo/KitShowcase'
import OrionCover from '../components/orion-cover/OrionCover'
import { AllNext, NEXT } from './CoversNext'


/* Development only: the case-study covers, drawn from each product's own UI, on each case study's ground.
   /portfolio/covers?c=orion|drifthub|change – a 1200 × 900 stage, captured into src/assets/images/cover-*.jpg */

const W = 1200
const H = 900

function Stage({ ground, children }: { ground: CSSProperties; children: ReactNode }) {
  return (
    <div className="relative overflow-hidden" style={{ width: W, height: H, ...ground }}>
      {children}
    </div>
  )
}

const ZOOM = 1.5

// Orion: the spreadsheet hands its row to the real student panel (the coded Orion cover, its last frame)
function Orion() {
  return (
    <Stage
      ground={{
        // OrionCover's own background, scaled to the stage, so it runs past the cover's top and bottom edges
        background: [
          'radial-gradient(497px 497px at 955px 100px, rgba(124,58,237,0.55), transparent 70%)',
          'radial-gradient(535px 535px at 1146px 788px, rgba(139,92,246,0.6), transparent 70%)',
          'radial-gradient(401px 401px at 783px 482px, rgba(196,181,253,0.55), transparent 70%)',
          'radial-gradient(439px 439px at 76px 731px, rgba(212,212,216,0.55), transparent 70%)',
          'linear-gradient(90deg, #eef0f2 0%, #e6e1fa 38%, #a78bfa 100%)',
        ].join(', '),
      }}
    >
      {/* The cover is drawn 1256 × 812; zoomed in so the spreadsheet and the panel read at thumbnail size */}
      <div className="absolute" style={{ left: 660 - 560 * ZOOM, top: 530 - 430 * ZOOM, width: 1256 * ZOOM, height: 812 * ZOOM }}>
        <OrionCover />
      </div>
    </Stage>
  )
}

// DriftHub: the listing grid as the live site draws it, and the featured card lifting out of it, unchanged
function Drifthub() {
  const grid = [CARS[2], CARS[0], CARS[4], CARS[3], CARS[6], CARS[5], CARS[1], CARS[7]]
  return (
    <Stage ground={{ background: `radial-gradient(60% 55% at 62% 58%, rgba(255,77,61,.55), rgba(255,77,61,0) 70%), ${C.bg}` }}>
      <div
        className="absolute grid grid-cols-4 text-[#fafafa] opacity-[0.55]"
        style={{ left: -150, top: -230, width: 1440, transform: 'rotate(-8deg)', transformOrigin: '50% 50%' }}
      >
        {grid.map((c) => (
          <Card key={c.id} c={c} hot={false} />
        ))}
      </div>
      <div
        className="absolute text-[#fafafa]"
        style={{ left: 600, top: 120, width: 360, background: C.bg, transform: 'rotate(4deg) scale(1.5)', transformOrigin: '0 0', boxShadow: '0 40px 90px -20px rgba(0,0,0,.85), 0 0 120px rgba(255,76,61,.35)' }}
      >
        <CarCard />
      </div>
    </Stage>
  )
}

// Change: "Something for the parent" from the live site – the tiles for the hour a parent waits outside
const BLUE = '#38a2f1'
const TILES: [string, string][] = [
  ['local_cafe', 'Kawiarnie'],
  ['sports_martial_arts', 'Siłownie'],
  ['bakery_dining', 'Piekarnie'],
  ['park', 'Park miejski'],
]
function Change() {
  return (
    <Stage ground={{ background: 'radial-gradient(65% 60% at 50% 62%, rgba(63,150,235,.7), rgba(63,150,235,0) 72%), #141313' }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..700&display=swap" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons&display=swap" />
      <div
        className="absolute overflow-hidden"
        style={{ left: 150, top: 150, width: 1040, height: 820, background: '#ebecf2', borderRadius: 28, fontFamily: 'Manrope, sans-serif', boxShadow: '0 50px 100px -30px rgba(0,10,40,.8)', transform: 'rotate(-5deg)', transformOrigin: '0 0' }}
      >
        <h2 className="absolute" style={{ left: 64, top: 64, color: BLUE, fontSize: 88, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1 }}>
          Coś dla rodzica…
        </h2>
        <div className="absolute grid grid-cols-2" style={{ left: 64, top: 210, width: 900, gap: 28 }}>
          {TILES.map(([icon, label]) => (
            <div
              key={label}
              className="flex items-center justify-center"
              style={{ height: 230, background: '#fafcff', borderRadius: 28, gap: 22, boxShadow: '0 24px 50px -18px rgba(40,50,80,.22)' }}
            >
              <span className="material-icons" style={{ color: BLUE, fontSize: 64 }}>
                {icon}
              </span>
              <span style={{ color: '#3b3d42', fontSize: 40, fontWeight: 500 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  )
}

export default function Covers() {
  const [params] = useSearchParams()
  const c = params.get('c')
  if (c === 'next') return <AllNext only={params.get('only')} />
  const Next = c ? NEXT[c] : undefined
  if (Next) return <div style={{ width: W, height: H }}><Next /></div>
  return (
    <div style={{ width: W, height: H }}>
      {c === 'drifthub' ? <Drifthub /> : c === 'change' ? <Change /> : <Orion />}
    </div>
  )
}
