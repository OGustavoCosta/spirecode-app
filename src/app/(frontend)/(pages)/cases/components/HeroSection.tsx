/* ======================================================================== */
/* IMPORTAÇÃO DE COMPONENTES */
import Breadcrumb from '@/components/navigation/Breadcrumb'

type HeroSectionProps = {
  total: number
  segments: number
}

/* zero à esquerda para manter a largura fixa dos números em mono */
const pad = (value: number) => String(value).padStart(2, '0')

function HeroSection({ total, segments }: HeroSectionProps){
  const stats = [
    { label: 'Projetos no ar', value: pad(total) },
    { label: 'Segmentos', value: pad(segments) },
    { label: 'Desde', value: '2019' },
  ]

  return(
    <div className="hero__background background-section pt-16 mlg:pt-24 pb-10">
      <section className="hero max-w-content w-full grid grid-cols-1 mlg:grid-cols-12 gap-y-12 gap-x-8 mlg:px-10 min-[1440px]:px-0">

        <header className="hero__header mlg:col-span-8 flex flex-col gap-8 font-ds-ibm-mono">
          <Breadcrumb items={[
            { name: 'Início', path: '/' },
            { name: 'Cases', path: '/cases' },
          ]}/>
          <h1 className="hero__title text-[clamp(2.5rem,6vw,5rem)]/[100%] tracking-[-0.02em] max-w-[16ch] ">
            Projetos que saíram do papel e foram para o ar.
          </h1>
        </header>

        <div className="hero__content mlg:col-span-4 flex flex-col justify-end gap-10">
          <p className="hero__text text-base/[150%] mlg:text-lg/[150%] text-ds-slate max-w-[60ch]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas posuere pretium nisl, vitae dictum lorem tempor in.
          </p>
        </div>
      </section>
    </div>
  )
}

export default HeroSection
