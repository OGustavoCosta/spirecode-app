import type { Case } from "@/payload-types"

/* ======================================================================== */
/* IMPORTAÇÃO DE COMPONENTES */
import AnchorButton from "@/components/button/AnchorButton"
import Breadcrumb from "@/components/navigation/Breadcrumb"

function HeroSection( data: Case ){

  const { title, slug, description, logo, cover, websiteUrl, segments, segmentsDescription, services } = data

  const logoMedia = typeof logo === 'object' ? logo : null
  const coverDesktop = typeof cover.desktop === 'object' ? cover.desktop : null
  const coverMobile = typeof cover.mobile === 'object' ? cover.mobile : null

  return(
    <div className="hero__background background-section px-0! pb-6">
      <section className="hero relative flex min-h-svh w-full flex-col-reverse mlg:flex-row">
        <div className="hero__content px-6 mlg:px-10 py-15 pt-20 flex flex-col gap-10 max-w-120 xl:max-w-140 2xl:max-w-180">

          {/* BREADCRUMB — no mobile a coluna de texto vem depois da capa, então
              ele sobe para uma aba recortada no topo da imagem */}
          <div className="hero__breadcrumb absolute top-0 left-0 z-8 max-w-[calc(100%-3rem)] bg-ds-off-white rounded-br-3xl px-6 py-4 mlg:static mlg:max-w-none mlg:bg-transparent mlg:rounded-none mlg:p-0">
            <Breadcrumb items={[
              { name: 'Início', path: '/' },
              { name: 'Cases', path: '/cases' },
              { name: title, path: `/cases/${slug}` },
            ]}/>
            {/* Bordas arredondadas */}
            <span className="w-6 aspect-square absolute top-0 right-px translate-x-full block bg-[radial-gradient(circle_at_bottom_right,transparent_23.5px,var(--color-ds-off-white)_24px)] mlg:hidden" aria-hidden="true"></span>
            <span className="w-6 aspect-square absolute bottom-0 left-0 translate-y-full block bg-[radial-gradient(circle_at_bottom_right,transparent_23.5px,var(--color-ds-off-white)_24px)] mlg:hidden" aria-hidden="true"></span>
          </div>

          {/* LOGO */}
          <div className="hero__wrapper">
            {logoMedia?.url ? (
              <img className="hero__logo max-h-16" src={logoMedia.url} alt={logoMedia.alt ?? title} />
            ) : null}
          </div>

          {/* EMPRESA */}
          <div className="hero__wrapper flex flex-col gap-2">
            <h1 className="hero__title font-ds-ibm-mono text-2xl font-medium">{title}</h1>
            <p className="hero__text text-base/[130%] mlg:text-lg/[130%]">{description}</p>
          </div>

          {/* SERVIÇOS */}
          <div className="hero__wrapper flex flex-col gap-2">
            <h2 className="hero__title font-ds-ibm-mono text-2xl font-medium">Serviços Contratados</h2>
            <p className="hero__text text-base/[130%] mlg:text-lg/[130%]">{services.join(' – ')}</p>
          </div>

          {/* SEGMENTO */}
          <div className="hero__wrapper flex flex-col gap-2">
            <h2 className="hero__title font-ds-ibm-mono text-2xl font-medium">Segmento de Atuação</h2>
            <p className="hero__text text-base/[130%] mlg:text-lg/[130%]">{segmentsDescription}</p>
          </div>

          {websiteUrl ? 
            <div className="hero__buttons">
              <AnchorButton text="Visite" link={websiteUrl} variant="outline" tone="dark"/>
            </div>
          : ''}
        </div>
        <div className="hero__wrapper h-svh w-full relative">
          {coverDesktop || coverMobile ? (
            <picture>
              {coverDesktop?.url ? <source media="(min-width: 32rem)" srcSet={coverDesktop.url} /> : null}
              <img
                className="hero__image w-full h-svh mlg:h-[98svh] object-cover mlg:rounded-bl-3xl bg-ds-neutral-100"
                src={coverMobile?.url ?? coverDesktop?.url ?? undefined}
                alt={coverDesktop?.alt ?? coverMobile?.alt ?? ''}
              />
            </picture>
          ) : null}
          <div className="hero__wrapper absolute inset-0 flex items-end justify-start p-6 pb-24 bg-black/5 mlg:hidden">
            <span className="hero__span text-5xl font-ds-ibm-mono text-ds-off-white">{title}</span>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HeroSection