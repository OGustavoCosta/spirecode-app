'use client'

/* ======================================================================== */
/* IMPORTAÇÃO DE HOOKS */
import { useState } from 'react'

/* ======================================================================== */
/* IMPORTAÇÃO DE COMPONENTES */
import Link from 'next/link'
import AnchorButton from '@/components/button/AnchorButton'

/* ======================================================================== */
/* IMPORTAÇÃO DE ANIMAÇÕES */
import { motion } from 'motion/react'
import { fadeUpItem } from '@/lib/animation'

/* ======================================================================== */
/* IMPORTAÇÃO DE ÍCONES */
import { ArrowUpRight } from 'lucide-react'

/* ======================================================================== */
/* IMPORTAÇÃO DE TIPAGEM */
import type { Case } from '@/payload-types'

export type CaseCardData = Pick<Case, 'id' | 'title' | 'slug' | 'cover' | 'websiteUrl' | 'excerpt' | 'services' | 'segments'>

type Service = Case['services'][number]

/* com depth padrão o upload já vem populado, mas o tipo ainda admite o id */
function resolveCover(cover: Case['cover']){
  return {
    desktop: typeof cover.desktop === 'object' ? cover.desktop : null,
    mobile: typeof cover.mobile === 'object' ? cover.mobile : null,
  }
}

/* Ritmo do bento grid no desktop: duas linhas 7/5 e 5/7, depois uma linha
   de três. As classes ficam literais para o Tailwind enxergar. */
/* cada item anima ao entrar na tela, já que as linhas do grid aparecem em
   momentos diferentes do scroll; once evita repetir ao rolar de volta */
const reveal = {
  variants: fadeUpItem,
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 0.2 },
} as const

const bentoSpans = [
  'mlg:col-span-7', 'mlg:col-span-5',
  'mlg:col-span-5', 'mlg:col-span-7',
  'mlg:col-span-4', 'mlg:col-span-4', 'mlg:col-span-4',
]

function CasesSection({ cases }: { cases: CaseCardData[] }){
  const [activeService, setActiveService] = useState<Service | null>(null)

  /* só os serviços que aparecem em algum case, na ordem em que surgem */
  const services = [...new Set(cases.flatMap(item => item.services))]

  const filtered = activeService ? cases.filter(item => item.services.includes(activeService)) : cases
  const [featured, ...rest] = filtered

  const filterStyle = 'cursor-pointer font-ds-ibm-mono text-[0.6875rem] uppercase tracking-[0.08em] px-3 py-1.5 border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-ascend'
  const filterState = (isActive: boolean) => isActive
    ? 'bg-ds-pine border-ds-pine text-ds-off-white'
    : 'border-ds-pine/20 text-ds-pine hover:border-ds-pine'

  return(
    <div className="cases__background background-section py-10 mlg:pb-24">
      <section className="cases max-w-content w-full flex flex-col gap-10">

        {/* FILTROS */}
        <header className="cases__header flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-ds-pine/12 mlg:px-10 min-[1440px]:px-0">
          <h2 className="cases__title font-ds-ibm-mono text-sm uppercase tracking-[0.04em]">
            Todos os cases <span className="text-ds-slate">({filtered.length})</span>
          </h2>
          <div className="cases__filters flex flex-wrap gap-2" role="group" aria-label="Filtrar cases por serviço">
            <button
              type="button"
              aria-pressed={activeService === null}
              onClick={() => setActiveService(null)}
              className={`cases__filter ${filterStyle} ${filterState(activeService === null)}`}
            >
              Todos
            </button>
            {services.map(service => (
              <button
                key={service}
                type="button"
                aria-pressed={activeService === service}
                onClick={() => setActiveService(service)}
                className={`cases__filter ${filterStyle} ${filterState(activeService === service)}`}
              >
                {service}
              </button>
            ))}
          </div>
        </header>

        {/* DESTAQUE */}
        {/* a key remonta o bloco quando o filtro troca o destaque, refazendo a entrada */}
        {featured ? <FeaturedCase key={featured.id} {...featured}/> : null}

        {/* GRID */}
        {rest.length ? (
          <ul className="cases__grid grid grid-cols-1 md:grid-cols-2 mlg:grid-cols-12 gap-x-6 gap-y-12 mlg:gap-x-8 mlg:gap-y-16">
            {rest.map((item, index) => (
              <motion.li key={item.id} className={`cases__item ${bentoSpans[index % bentoSpans.length]}`} {...reveal}>
                <CaseCard {...item}/>
              </motion.li>
            ))}
          </ul>
        ) : null}

        {!featured ? (
          <p className="cases__empty font-ds-ibm-mono text-sm text-ds-slate py-16">Nenhum case com esse serviço por enquanto.</p>
        ) : null}
      </section>
    </div>
  )
}

/* ======================================================================== */
/* CASE EM DESTAQUE — mesmo bloco com recorte da home */
function FeaturedCase({ title, slug, excerpt, services, websiteUrl, cover, segments }: CaseCardData){
  const { desktop, mobile } = resolveCover(cover)

  return(
    <motion.article className="featuredCase h-190 md:h-200 relative isolate" {...reveal}>
      <picture>
        {desktop?.url ? <source media="(min-width: 62rem)" srcSet={desktop.url}/> : null}
        <img
          src={mobile?.url ?? desktop?.url ?? undefined}
          alt={mobile?.alt ?? desktop?.alt ?? ''}
          className="featuredCase__img w-full h-full object-cover rounded-3xl bg-ds-neutral-200 absolute inset-0 -z-2"
        />
      </picture>
      <div className="featuredCase__overlay rounded-3xl bg-linear-to-t md:bg-linear-to-r from-black/50 to-black/0 absolute inset-0 -z-1"></div>

      <div className="featuredCase__wrapper px-6 sm:px-7 mlg:px-10 pt-30 sm:pt-12 pb-13 sm:pb-15 mlg:py-15 text-ds-off-white flex flex-col h-full w-full max-w-140 justify-between">
        <header className="featuredCase__header flex flex-col gap-6 sm:gap-8 font-ds-ibm-mono">
          <div className="featuredCase__badges flex flex-wrap gap-y-4 gap-x-6 sm:gap-x-8">
            {services.map(service => (
              <span key={service} className="featuredCase__badge block text-[0.625rem] sm:text-[0.75rem] px-3 py-1.5 rounded-lg bg-ds-off-white text-ds-pine font-semibold">{service}</span>
            ))}
          </div>
          <h3 className="featuredCase__title text-5xl/[100%] xs:text-7xl/[100%] mlg:text-8xl/[100%]">{title}</h3>
        </header>

        <div className="featuredCase__content flex flex-col gap-8">
          <p className="featuredCase__text text-base/[120%] sm:text-lg/[120%]">{excerpt}</p>
          <div className="featuredCase__buttons flex flex-wrap gap-y-4 gap-x-6">
            <AnchorButton text="Entenda o projeto" link={`/cases/${slug}`} variant="solid" tone="light"/>
            {websiteUrl ? <AnchorButton text="Visite" link={websiteUrl} variant="outline" tone="light"/> : null}
          </div>
        </div>
      </div>

      {/* RECORTE */}
      <div className="featuredCase__tab absolute top-0 -right-px z-8 bg-ds-off-white rounded-bl-3xl pl-5 pb-4 mlg:pl-8 mlg:pb-5 flex items-start gap-6 mlg:gap-10 font-ds-ibm-mono text-[0.6875rem] uppercase tracking-[0.08em]">
        <span className="featuredCase__tabLabel">Destaque</span>
        <span className="featuredCase__tabMeta hidden sm:block text-ds-slate">{segments}</span>
        {/* Bordas arredondadas */}
        <span className="w-6 aspect-square absolute top-0 left-px -translate-x-full block bg-[radial-gradient(circle_at_bottom_left,transparent_23.5px,var(--color-ds-off-white)_24px)]" aria-hidden="true"></span>
        <span className="w-6 aspect-square absolute bottom-0 right-0 translate-y-full block bg-[radial-gradient(circle_at_bottom_left,transparent_23.5px,var(--color-ds-off-white)_24px)]" aria-hidden="true"></span>
      </div>
    </motion.article>
  )
}

/* ======================================================================== */
/* CARD DO GRID */
function CaseCard({ title, slug, excerpt, services, cover, segments }: CaseCardData){
  const { desktop, mobile } = resolveCover(cover)

  return(
    <Link href={`/cases/${slug}`} className="caseCard group flex flex-col gap-4 text-ds-pine focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ds-ascend rounded-3xl">
      <div className="caseCard__banner relative w-full h-80 md:h-96 mlg:h-120 rounded-3xl overflow-hidden bg-ds-neutral-200">
        <img
          src={desktop?.url ?? mobile?.url ?? undefined}
          alt={desktop?.alt ?? mobile?.alt ?? ''}
          loading="lazy"
          className="caseCard__image w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>

      <div className="caseCard__content flex flex-col gap-4">
        <div className="caseCard__meta flex justify-between gap-6 pb-1.5 border-b border-current font-ds-ibm-mono text-[0.75rem]/[100%] md:text-sm/[100%] uppercase">
          <span className="caseCard__services">{services.join(' · ')}</span>
          <span className="caseCard__segments text-ds-slate shrink-0">{segments}</span>
        </div>
        <div className="caseCard__wrapper flex justify-between items-start gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="caseCard__title text-xl/[120%] md:text-2xl/[120%] font-ds-ibm-mono">{title}</h3>
            <p className="caseCard__text text-base/[150%] text-ds-slate max-w-[60ch]">{excerpt}</p>
          </div>
          <ArrowUpRight size={24} strokeWidth={1.5} className="caseCard__arrow shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none" aria-hidden="true"/>
        </div>
      </div>
    </Link>
  )
}

export default CasesSection
