import { lazy, Suspense, type ReactNode } from 'react'
import IdentityCase, { type Screens } from './IdentityCase'
// All of the page's words live in this file; edit it and the page updates
import source from '../../content/orion.md?raw'
import { COLOURS, GROUNDS } from '../styles/grounds'

// The live demos are sizeable UI plus a font, so each loads as its own chunk, only on this page
const OrionLiveDemo = lazy(() => import('../components/orion-demo/OrionLiveDemo'))
const OrionExamDemo = lazy(() => import('../components/orion-exam-demo/OrionExamDemo'))
const OrionManagerDemo = lazy(() => import('../components/orion-manager-demo/OrionManagerDemo'))
const OrionBookingDemo = lazy(() => import('../components/orion-booking-demo/OrionBookingDemo'))
const OrionAssignDemo = lazy(() => import('../components/orion-assign-demo/OrionAssignDemo'))

function DemoFallback({ ratio = '1440 / 900' }: { ratio?: string }) {
  // Same footprint as the demo (stage + step labels), so nothing shifts when it arrives
  return (
    <div className="flex w-full flex-col gap-3" aria-hidden>
      <div className="w-full rounded-corner bg-[#fafafa]/80" style={{ aspectRatio: ratio }} />
      <div className="h-5" />
    </div>
  )
}

const demo = (node: ReactNode, ratio?: string) => <Suspense fallback={<DemoFallback ratio={ratio} />}>{node}</Suspense>

// The screens a copy file can name with "## Screen: id"
const SCREENS: Screens = {
  profile: { node: demo(<OrionLiveDemo />) },
  exam: { node: demo(<OrionExamDemo />) },
  manager: { node: demo(<OrionManagerDemo />) },
  booking: { node: demo(<OrionBookingDemo />) },
  assign: { node: demo(<OrionAssignDemo />, '1440 / 1024'), ratio: 1440 / 1024 },
}

// The case study's ground: its colour in several shades over a dark base (styles/grounds)
const GROUND = GROUNDS.orion

export default function Orion() {
  return <IdentityCase slug="orion" docTitle="Orion, a CRM and exam system – Jan Garstecki" source={source} screens={SCREENS} ground={GROUND} accent={COLOURS.orion} />
}
