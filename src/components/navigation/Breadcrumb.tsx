/* ======================================================================== */
/* IMPORTAÇÃO DE COMPONENTES */
import Link from 'next/link'

/* ======================================================================== */
/* SCHEMA.ORG */
import type { BreadcrumbList, WithContext } from 'schema-dts'

const siteUrl = 'https://spirecode.com.br'

export type BreadcrumbItem = {
  name: string
  path: string
}

type BreadcrumbProps = {
  items: BreadcrumbItem[]
  className?: string
}

/* O último item é sempre a página atual: vira texto com aria-current e não
   link. O mesmo array alimenta o JSON-LD, então os dois nunca divergem. */
function Breadcrumb({ items, className }: BreadcrumbProps){
  const jsonLd: WithContext<BreadcrumbList> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: new URL(path, siteUrl).toString(),
    })),
  }

  return(
    <nav aria-label="Trilha de navegação" className={`breadcrumb ${className ?? ''}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ol className="breadcrumb__list flex flex-wrap items-center gap-2 font-ds-ibm-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ds-slate">
        {items.map(({ name, path }, index) => {
          const isCurrent = index === items.length - 1

          return (
            <li key={path} className="breadcrumb__item flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {isCurrent ? (
                <span aria-current="page" className="breadcrumb__current text-ds-pine">{name}</span>
              ) : (
                <Link href={path} className="breadcrumb__link link-underline hover:text-ds-pine transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-ascend">{name}</Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumb
