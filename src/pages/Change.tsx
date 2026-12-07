import { lazy, Suspense, type ReactNode } from 'react'
import IdentityCase, { still } from './IdentityCase'
import imgResearch from '../assets/images/change-research.webp'
// All of the page's words live in this file; edit it and the page updates
import source from '../../content/change.md?raw'

// change.edu.pl as it is live, in code: the site's design, with the pages animating in
const ValuesDemo = lazy(() => import('../components/change-demo/ValuesDemo'))
const CourseDemo = lazy(() => import('../components/change-demo/CourseDemo'))
const ParentDemo = lazy(() => import('../components/change-demo/ParentDemo'))

// each demo keeps the proportions of the still it replaces
const demo = (node: ReactNode, w: number, h: number) => ({
  node: <Suspense fallback={<div className="w-full" style={{ aspectRatio: `${w} / ${h}`, background: '#EBECF2' }} />}>{node}</Suspense>,
  ratio: w / h,
})

// The screens content/change.md can name with "## Screen: id".
// The stills the demos replaced are still in assets/images (change-decision1–3).
const SCREENS = {
  'change-research': still(imgResearch, 1800, 906, 'The affinity framework: an insight from the owner leads to a tone of voice, a UX challenge and a solution idea, with "boutique school in the neighbourhood" worked through as an example'),
  'change-decision1': demo(<ValuesDemo />, 1760, 1588),
  'change-decision2': demo(<CourseDemo />, 1760, 1178),
  'change-decision3': demo(<ParentDemo />, 1760, 700),
}

// The same ground as the other case studies – a dark base with a glow – in Change's blue
const GROUND = {
  image: 'radial-gradient(60% 45% at 50% 55%, rgba(63, 150, 235, 0.6), rgba(63, 150, 235, 0) 70%)',
  color: '#141313',
}

export default function Change() {
  return <IdentityCase slug="change" docTitle="Change, an English academy website – Jan Garstecki" source={source} screens={SCREENS} ground={GROUND} />
}
