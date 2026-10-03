import { getPayload } from 'payload'
import configPromise from '@payload-config'

import { notFound } from "next/navigation"

/* ======================================================================== */
/* IMPORTAÇÃO DE COMPONENTES */
import PostsSection from "@/components/sections/PostsSection"
import HeroSection from "./components/HeroSection"
import ContentSection from "./components/BodySection"


async function CasePage({ params } : { params: Promise<{slug: string}> }) {

  const payload = await getPayload({ config: configPromise })
  const { slug } = await params

  const { docs } = await payload.find({
    collection: 'cases',
    where: {
      slug: {equals: slug}
    },
    limit: 1,
  })

  const data = docs[0]

  return (
    <>
      <HeroSection {...data}/>
      <ContentSection {...data}/>
      <PostsSection/>
    </>
  )
}

export default CasePage
