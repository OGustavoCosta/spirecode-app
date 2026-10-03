import type { Case } from "@/payload-types"
import { RichText } from '@payloadcms/richtext-lexical/react'

function BodySection( data: Case ){

  const { logo, sections } = data

  const logoMedia = typeof logo === 'object' ? logo : null

  return(
    <div className="body__background background-section p-20">
      <section className="body flex w-full gap-10">
        <div className="body__tracker">
          <div className="body__summary w-60 sticky top-24">
            <ul className="body__list flex flex-col gap-4">
              {sections.map(({ id, title, slug }, index) => (
                <li className="body__item link-underline" key={id}><a href={`#${slug}`} className="body__link">{`${index + 1}. ${title}`}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="body__wrapper w-full flex flex-col gap-24">
          {sections.map(({ id, title, slug, variant, image, body }, index) => {
            const sectionImage = typeof image === 'object' ? image : null
            const isReversed = index % 2 !== 0

            return (
              <article id={slug} key={id} className={`body__article flex items-center gap-16 scroll-mt-24 ${isReversed ? 'flex-row-reverse' : 'flex-row'}`}>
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