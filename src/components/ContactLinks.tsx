import { IconBrandLinkedin, IconPhone, IconMail, IconFileText } from '@tabler/icons-react'

type Props = {
  className?: string
  visible?: boolean
  // white text, for a dark or coloured ground
  light?: boolean
  // add the CV (a PDF in public/) as the last link
  cv?: boolean
}

export default function ContactLinks({ className = '', visible = true, light = false, cv = false }: Props) {
  const link = `text-base underline decoration-from-font underline-offset-2 ${light ? 'text-white' : 'text-black-200'}`
  const itemClass = `flex items-center gap-2 transition-all duration-500 ease-out ${
    visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
  }`

  const itemStyle = (delayMs: number) => ({ transitionDelay: `${delayMs}ms` })

  return (
    <div className={`flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:items-start sm:gap-6 ${className}`}>
      <div className={itemClass} style={itemStyle(0)}>
        <IconBrandLinkedin className="size-4" />
        <a
          href="https://www.linkedin.com/in/jan-garstecki-339068201/"
          target="_blank"
          rel="noreferrer"
          className={link}
        >
          see my profile
        </a>
      </div>
      <div className={itemClass} style={itemStyle(120)}>
        <IconPhone className="size-4" />
        <a
          href="tel:+48784381328"
          className={link}
        >
          +48 784 381 328
        </a>
      </div>
      <div className={itemClass} style={itemStyle(240)}>
        <IconMail className="size-4" />
        <a
          href="mailto:jasiek.garstecki@gmail.com"
          className={link}
        >
          jasiek.garstecki@gmail.com
        </a>
      </div>
      {cv && (
        <div className={itemClass} style={itemStyle(360)}>
          <IconFileText className="size-4" />
          <a href={`${import.meta.env.BASE_URL}Jan-Garstecki-CV.pdf`} target="_blank" rel="noreferrer" className={link}>
            CV (PDF)
          </a>
        </div>
      )}
    </div>
  )
}
