/* ======================================================================== */
/* PREENCHE O SEGMENTO DOS CASES EXISTENTES
   Uso: npx cross-env NODE_ENV=production pnpm payload run scripts/fill-segments.ts

   Rodar depois da migration 20261024_083642_segments_select e antes de
   tornar "segments" obrigatório em Cases.ts. Só altera cases sem segmento. */

import { getPayload } from 'payload'
import config from '../src/payload.config'

import type { Case } from '../src/payload-types'
import { mockCases } from './data/mockCases'

const payload = await getPayload({ config })

/* o case real não está no mock */
const segmentBySlug: Record<string, Case['segments']> = {
  'pousada-canto-da-serra': 'Hotelaria',
}
for (const item of mockCases) {
  if (item.segments) segmentBySlug[item.slug] = item.segments
}

const mockSlugs = new Set(mockCases.map(item => item.slug))
const mockDescription = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas posuere pretium mauris, vitae dictum lorem tempor in.'

const { docs } = await payload.find({
  collection: 'cases',
  where: { segments: { exists: false } },
  pagination: false,
  depth: 0,
})

for (const doc of docs) {
  const segment = segmentBySlug[doc.slug]

  if (!segment) {
    payload.logger.warn(`[segments] ${doc.slug} sem segmento mapeado, preencha pelo admin`)
    continue
  }

  /* o seed antigo gravou o segmento curto no campo de texto, que a migration
     renomeou para segmentsDescription: nos fictícios ele vira lorem ipsum */
  const isMock = mockSlugs.has(doc.slug)

  await payload.update({
    collection: 'cases',
    id: doc.id,
    data: isMock ? { segments: segment, segmentsDescription: mockDescription } : { segments: segment },
  })
  payload.logger.info(`[segments] ${doc.slug} → ${segment}`)
}

process.exit(0)
