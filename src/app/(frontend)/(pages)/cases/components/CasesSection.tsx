import { getPayload } from 'payload'
import configPromise from '@payload-config'

async function CasesSection(){
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'cases',
    select: {
      slug: true,
      title: true,
      excerpt: true,
    },
    sort: '-createdAt',
  })

  return(
    <div className="cases__background background-section py-16">
      <section className="cases max-w-content grid gap-8 grid-cols-3">
        {docs.map(({ title, slug, excerpt }) => (
          <a
            key={slug}
            href={`/cases/${slug}`}
            className="case block bg-ds-neutral-200 aspect-square rounded-3xl p-6 text-ds-neutral-900"
          >
            <span className="flex h-full flex-col justify-end">
              <span className="text-lg font-semibold">{title}</span>
              {excerpt && <span className="mt-2 text-sm">{excerpt}</span>}
            </span>
          </a>
        ))}
      </section>
    </div>
  )
}

export default CasesSection