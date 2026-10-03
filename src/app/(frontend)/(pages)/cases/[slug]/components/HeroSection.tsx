import type { Case } from "@/payload-types"

/* ======================================================================== */
/* IMPORTAÇÃO DE COMPONENTES */
import AnchorButton from "@/components/button/AnchorButton"

function HeroSection( data: Case ){

  const { title, description, logo, cover, websiteUrl, segments, services } = data

  const logoMedia = typeof logo === 'object' ? logo : null
  const coverDesktop = typeof cover.desktop === 'object' ? cover.desktop : null
  const coverMobile = typeof cover.mobile === 'object' ? cover.mobile : null

  return(
    <div className="hero__background background-section p-0!">
      <section className="hero flex min-h-svh w-full">
        <div className="hero__content px-10 py-15 flex flex-col gap-10 max-w-120 xl:max-w-140 2xl:max-w-180">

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
            <h2 className="hero__title font-ds-ibm-mono text-2xl font-medium">Segmentos de Atuação</h2>
            <p className="hero__text text-base/[130%] mlg:text-lg/[130%]">{segments}</p>
          </div>

          {websiteUrl ? 
            <div className="hero__buttons">
              <AnchorButton text="Visite" link={websiteUrl} variant="outline" tone="dark"/>
            </div>
          : ''}
        </div>
        <div className="hero__wrapper min-h-svh w-full">
          {coverDesktop || coverMobile ? (
            <picture>
              {coverDesktop?.url ? <source media="(min-width: 62rem)" srcSet={coverDesktop.url} /> : null}
              <img
                className="hero__image w-full min-h-svh object-cover rounded-bl-3xl bg-ds-neutral-100"
                src={coverMobile?.url ?? coverDesktop?.url ?? undefined}
                alt={coverDesktop?.alt ?? coverMobile?.alt ?? ''}
              />
            </picture>
          ) : null}
        </div>
      </section>
    </div>
  )
}

export default HeroSection