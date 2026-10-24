import type { Case } from "@/payload-types"
import { RichText } from '@payloadcms/richtext-lexical/react'

function BodySection( data: Case ){

  const { logo, sections } = data

  const logoMedia = typeof logo === 'object' ? logo : null

  return(
    <div className="body__background background-section px-0 mlg:px-20 border-y border-y-ds-neutral-100">
      <section className="body flex flex-col mlg:flex-row w-full mlg:gap-20">
        <div className="body__tracker py-4 mlg:py-20 sticky top-[56px] mlg:static border-ds-neutral-100 max-mlg:border-b border-r bg-ds-off-white">
          <div className="body__summary w-full mlg:w-60 mlg:sticky top-24 mlg:pr-20">
            <ul className="body__list flex mlg:flex-col gap-6 mlg:gap-4 max-mlg:overflow-x-auto max-mlg:px-6 max-mlg:py-1 max-mlg:snap-x scrollbar-none [&::-webkit-scrollbar]:hidden max-mlg:mask-[linear-gradient(to_right,black_calc(100%-32px),transparent)]">
              {sections.map(({ id, title, slug }, index) => (
                <li className="body__item shrink-0 whitespace-nowrap max-mlg:snap-start" key={id}><a href={`#${slug}`} className="body__link link-underline font-medium">{`${index + 1}. ${title}`}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="body__wrapper @container w-full flex flex-col gap-24 py-12 mlg:py-20 px-6 mlg:px-0">
          {sections.map(({ id, title, slug, variant, image, body }, index) => {
            const sectionImage = typeof image === 'object' ? image : null
            const isReversed = index % 2 !== 0

            return (
              <article id={slug} key={id} className={`body__article flex flex-col-reverse items-center gap-8 @3xl:gap-16 scroll-mt-24 ${isReversed ? '@3xl:flex-row-reverse' : '@3xl:flex-row'}`}>
                <div className="body__wrapper w-full flex flex-col items-start gap-4">
                  {
                    variant === 'logo' ?
                    logoMedia?.url ? (
                      <img className="hero__logo max-h-16" src={logoMedia.url} alt={logoMedia.alt ?? ''} />
                    ) : null

                    : <h2 className="body__title text-lg/[120%] mlg:text-xl/[120%] font-bold uppercase">{title}</h2>
                  }
                  <RichText className="body__richText flex flex-col gap-4" data={body}/>
                </div>
                <div className={`body__wrapper w-full flex items-center justify-center`}>
                  {sectionImage?.url ? (
                    <img src={sectionImage.url} alt={sectionImage.alt ?? ''} className="body__image max-w-full" />
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default BodySection