import IdentityCase, { still } from './IdentityCase'
import imgResearch from '../assets/images/change-research.webp'
import imgDecision1 from '../assets/images/change-decision1.webp'
import imgDecision2 from '../assets/images/change-decision2.webp'
import imgDecision3 from '../assets/images/change-decision3.webp'
// All of the page's words live in this file; edit it and the page updates
import source from '../../content/change.md?raw'

// The screens content/change.md can name with "## Screen: id"
const SCREENS = {
  'change-research': still(imgResearch, 1800, 906),
  'change-decision1': still(imgDecision1, 1760, 1588),
  'change-decision2': still(imgDecision2, 1760, 1178),
  'change-decision3': still(imgDecision3, 1760, 700),
}

// The same ground as the other case studies – a dark base with a glow – in Change's blue
const GROUND = {
  image: 'radial-gradient(60% 45% at 50% 55%, rgba(63, 150, 235, 0.6), rgba(63, 150, 235, 0) 70%)',
  color: '#141313',
}

export default function Change() {
  return <IdentityCase slug="change" docTitle="Change, an English academy website – Jan Garstecki" source={source} screens={SCREENS} ground={GROUND} />
}
