import { frame } from './frame'

const LINKS = [
  { label: 'LinkedIn', value: 'see my profile', href: 'https://www.linkedin.com/in/jan-garstecki-339068201/', external: true },
  { label: 'Phone', value: '+48 784 381 328', href: 'tel:+48784381328' },
  { label: 'Email', value: 'jasiek.garstecki@gmail.com', href: 'mailto:jasiek.garstecki@gmail.com' },
]

export default function SiteContact() {
  return (
    <footer id="contact" className="scroll-mt-14 bg-night text-paper">
      <div className={`${frame} grid grid-cols-1 gap-12 pb-10 pt-20 md:grid-cols-12 md:pt-28`}>
        <h2 className="font-serif text-[44px] font-normal leading-[1.02] tracking-[-0.025em] md:col-span-7 md:text-[72px]">
          Let&rsquo;s get in touch
        </h2>
        <dl className="flex flex-col gap-6 md:col-span-5 md:pt-4">
          {LINKS.map((l) => (
            <div key={l.label} className="flex flex-col gap-1 border-t border-white/15 pt-4">
              <dt className="text-sm text-paper/60">{l.label}</dt>
              <dd>
                <a
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="thread-link text-lg text-paper md:text-xl"
                >
                  {l.value}
                  {l.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </dd>
            </div>
          ))}
        </dl>
        <p className="border-t border-white/15 pt-6 text-sm text-paper/60 md:col-span-12">&copy; Jan Garstecki {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
