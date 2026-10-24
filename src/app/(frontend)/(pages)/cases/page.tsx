/* ======================================================================== */
/* IMPORTAÇÃO DO PAYLOAD */
import { getPayload } from 'payload'
import configPromise from '@payload-config'

/* ======================================================================== */
/* IMPORTAÇÃO DE SEÇÕES */
import HeroSection from "./components/HeroSection"
import CasesSection from "./components/CasesSection"
import PostsSection from "@/components/sections/PostsSection"
import ContactSection from "@/components/sections/ContactSection"

/* ======================================================================== */
/* METADADOS */
export const metadata = {
  title: 'Cases',
}

async function CasesPage() {
  const payload = await getPayload({ config: configPromise })

  const { docs: cases } = await payload.find({
    collection: 'cases',
    select: {
      slug: true,
      title: true,
      excerpt: true,
      services: true,
      segments: true,
      websiteUrl: true,
      cover: true,
    },
    sort: '-createdAt',
    pagination: false,
  })

  const segments = new Set(cases.map(item => item.segments)).size

  return (
    <>
      <HeroSection total={cases.length} segments={segments}/>
      <CasesSection cases={cases}/>
      <PostsSection/>
      <ContactSection/>
    </>
  )
}

export default CasesPage
