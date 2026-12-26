import Engagement from './Engagement'
import WorkRows from './home/WorkRows'
import { caseStudies } from '../data/works'

// The end of a case study: the invitation to get in touch, on a full black screen the last chapter slides up off,
// and then the other case studies as the home page's rows, which slide up over it in turn and fan out.
export default function CaseEnd({ slug }: { slug: string }) {
  return (
    <div className="oi-case-end">
      <Engagement stop className="case-invite" />
      <section aria-label="More case studies" className="case-rise bg-[#fbfafa]">
        <WorkRows items={caseStudies.filter((w) => w.slug !== slug)} />
      </section>
    </div>
  )
}
