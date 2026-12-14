import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { examples } from '../content'

// Galeria horitzontal de mòbils amb els exemples de l'app Vora.
// Al mòbil es llisca amb el dit; a l'ordinador, amb les fletxes.
export function Examples() {
  const track = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const move = (direction: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-card]')
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8
    el.scrollBy({ left: direction * step * 2, behavior: 'smooth' })
  }

  return (
    <section id="exemples" className="scroll-mt-20 border-t border-line bg-surface-2/60 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow={examples.eyebrow}
            title={examples.title}
            description={examples.description}
          />
          <div className="hidden shrink-0 gap-2 sm:flex">
            {([-1, 1] as const).map((direction) => (
              <button
                key={direction}
                type="button"
                onClick={() => move(direction)}
                disabled={direction === -1 ? edges.start : edges.end}
                aria-label={direction === -1 ? 'Exemples anteriors' : 'Més exemples'}
                className="depth round relative grid size-11 place-items-center rounded-full bg-surface text-fg transition-[background-color,opacity,transform] duration-200 hover:bg-bg active:scale-95 disabled:opacity-35"
              >
                {direction === -1 ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
              </button>
            ))}
          </div>
        </div>
      </Container>

      <div
        ref={track}
        onScroll={update}
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [--gutter:1.25rem] sm:[--gutter:max(2rem,calc((100vw_-_1120px)/2_+_2rem))] px-(--gutter) scroll-px-(--gutter) pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {examples.items.map((item, index) => (
          <Reveal key={item.href} delay={Math.min(index, 4) * 0.06} className="shrink-0 snap-start">
            <a
              data-card
              href={item.href}
              target="_blank"
              rel="noopener"
              className="group block w-[min(68vw,236px)] sm:w-[236px]"
            >
              <div className="rounded-[32px] bg-[#1c1b19] p-[6px] shadow-glow transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
                <img
                  src={item.image}
                  alt={`Web d’exemple de ${item.name}, vista en un mòbil`}
                  width={360}
                  height={800}
                  loading="lazy"
                  className="aspect-[360/800] w-full rounded-[26px] object-cover"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-3 px-1">
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-2">{item.sector}</p>
                  <h3 className="mt-1 font-display text-[19px] leading-tight tracking-[-0.01em]">{item.name}</h3>
                  <p className="mt-0.5 text-[13px] text-faint">{item.town}</p>
                </div>
                <span
                  aria-hidden
                  className="round mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-accent transition-colors group-hover:border-accent/40 group-hover:bg-surface"
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
              <span className="sr-only">{examples.openLabel}</span>
            </a>
          </Reveal>
        ))}
      </div>

      <Container>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-[15px] leading-relaxed text-muted">{examples.note}</p>
          <Button href={examples.cta.href} target="_blank" rel="noopener" className="w-full sm:w-auto">
            {examples.cta.label}
          </Button>
        </div>
      </Container>
    </section>
  )
}
