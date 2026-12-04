import { lazy, Suspense, type ReactNode } from 'react'
import IdentityCase from './IdentityCase'
// All of the page's words live in this file; edit it and the page updates
import source from '../../content/drifthub.md?raw'

// Coded, scripted demos built from the live product's layout (drifthub.net at 1440 wide)
const BrowseDemo = lazy(() => import('../components/drifthub-demo/BrowseDemo'))
const SpotsDemo = lazy(() => import('../components/drifthub-demo/SpotsDemo'))
const PanelDemo = lazy(() => import('../components/drifthub-demo/PanelDemo'))
const KitShowcase = lazy(() => import('../components/drifthub-demo/KitShowcase'))
const ShopDemo = lazy(() => import('../components/drifthub-demo/ShopDemo'))

const demo = (node: ReactNode) => ({
  node: <Suspense fallback={<div className="w-full" style={{ aspectRatio: '1440 / 900', background: '#121212' }} />}>{node}</Suspense>,
  ratio: 1440 / 900,
})

// The screens content/drifthub.md can name with "## Screen: id".
// The Figma stills these replaced are still in assets/images (drifthub-01, -02, -03, -04a, -04b).
const SCREENS = {
  'drifthub-01': demo(<BrowseDemo />),
  'drifthub-02': demo(<KitShowcase />),
  'drifthub-03': demo(<SpotsDemo />),
  'drifthub-04': demo(<PanelDemo />),
  'drifthub-05': demo(<ShopDemo />),
}

// Dark, like the product, with the red-orange glow the old page used
const GROUND = {
  image: 'radial-gradient(60% 45% at 50% 55%, rgba(255, 77, 61, 0.55), rgba(255, 77, 61, 0) 70%)',
  color: '#141313',
}

export default function Drifthub() {
  return <IdentityCase slug="drifthub" docTitle="DriftHub, a drift-community marketplace – Jan Garstecki" source={source} screens={SCREENS} ground={GROUND} />
}
