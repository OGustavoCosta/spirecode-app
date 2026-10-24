/* ======================================================================== */
/* SEED DE CASES FICTÍCIOS
   Uso: npx cross-env NODE_ENV=production pnpm payload run scripts/seed-cases.ts

   NODE_ENV=production é obrigatório quando o DATABASE_URL aponta para o
   banco de produção: fora dele o adapter faz push do schema ao conectar.

   Cria um case por item do mockCases, pulando slugs que já existem no banco.
   As imagens vêm do Picsum e o logo é um SVG gerado com o nome do cliente. */

import { getPayload } from 'payload'
import config from '../src/payload.config'

import { mockCases } from './data/mockCases'

const payload = await getPayload({ config })

/* ======================================================================== */
/* UPLOAD */
async function uploadFromUrl(url: string, name: string, alt: string){
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Falha ao baixar ${url}: ${response.status}`)

  const data = Buffer.from(await response.arrayBuffer())

  return payload.create({
    collection: 'media',
    data: { alt },
    file: { data, name, mimetype: 'image/jpeg', size: data.length },
  })
}

async function uploadLogo(title: string, slug: string){
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 80"><text x="0" y="56" font-family="IBM Plex Mono, monospace" font-size="48" font-weight="700" fill="#0E2B24">${title.replace(/&/g, '&amp;')}</text></svg>`
  const data = Buffer.from(svg)

  return payload.create({
    collection: 'media',
    data: { alt: `Logo ${title}` },
    file: { data, name: `${slug}-logo.svg`, mimetype: 'image/svg+xml', size: data.length },
  })
}

/* ======================================================================== */
/* RICH TEXT — estado mínimo do Lexical com parágrafos simples */
function richText(paragraphs: string[]){
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: paragraphs.map(text => ({
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        children: [{ type: 'text', text, format: 0, style: '', mode: 'normal', detail: 0, version: 1 }],
      })),
    },
  }
}

const lorem = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas posuere pretium nisl, vitae dictum lorem tempor in. Integer feugiat, nunc a facilisis tincidunt, sem lorem placerat urna, at tempus metus mi vel ligula.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
]

/* ======================================================================== */
/* EXECUÇÃO */
for (const item of mockCases) {
  const { totalDocs } = await payload.count({
    collection: 'cases',
    where: { slug: { equals: item.slug } },
  })

  if (totalDocs) {
    payload.logger.info(`[seed] ${item.slug} já existe, pulando`)
    continue
  }

  /* guarda os ids para limpar as imagens se o case falhar no meio */
  const mediaIds: number[] = []

  try {
    const logo = await uploadLogo(item.title, item.slug)
    mediaIds.push(logo.id)
    const desktop = await uploadFromUrl(item.cover.desktop, `${item.slug}-cover-desktop.jpg`, `Capa do projeto ${item.title}`)
    mediaIds.push(desktop.id)
    const mobile = await uploadFromUrl(item.cover.mobile, `${item.slug}-cover-mobile.jpg`, `Capa do projeto ${item.title}`)
    mediaIds.push(mobile.id)
    const sectionImage = await uploadFromUrl(`https://picsum.photos/seed/spire-case-${item.id}-solucao/1200/800`, `${item.slug}-solucao.jpg`, `Solução entregue para ${item.title}`)
    mediaIds.push(sectionImage.id)

    await payload.create({
      collection: 'cases',
      draft: false,
      data: {
        _status: 'published',
        title: item.title,
        slug: item.slug,
        generateSlug: false,
        logo: logo.id,
        cover: { desktop: desktop.id, mobile: mobile.id },
        websiteUrl: item.websiteUrl,
        excerpt: item.excerpt,
        description: `${item.excerpt} ${lorem[0]}`,
        services: item.services,
        segments: item.segments,
        segmentsDescription: lorem[1],
        sections: [
          { title: 'Empresa', slug: 'empresa', variant: 'logo', body: richText(lorem) },
          { title: 'Desafio', slug: 'desafio', variant: 'title', body: richText(lorem) },
          { title: 'Solução', slug: 'solucao', variant: 'title', body: richText(lorem), image: sectionImage.id },
        ],
      },
    })

    payload.logger.info(`[seed] ${item.slug} criado`)
  } catch (error) {
    payload.logger.error({ err: error }, `[seed] falha em ${item.slug}, removendo imagens enviadas`)
    if (mediaIds.length) {
      await payload.delete({ collection: 'media', where: { id: { in: mediaIds } } })
    }
  }
}

process.exit(0)
