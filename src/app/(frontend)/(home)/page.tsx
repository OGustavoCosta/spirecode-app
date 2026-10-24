/* ======================================================================== */
/* IMPORTAÇÃO DO PAYLOAD */
import { getPayload } from 'payload'
import configPromise from '@payload-config'

/* ======================================================================== */
/* IMPORTAÇÃO DE SEÇÕES */
import HeroSection from "./components/HeroSection"
import ServicesSection from "./components/ServicesSection"
import WhyUsSection from "@/components/sections/WhyUsSection"
import CasesSection from "./components/CasesSection"
import PostsSection from "@/components/sections/PostsSection"
import ContactSection from "@/components/sections/ContactSection"

async function HomePage() {
  const payload = await getPayload({ config: configPromise })

  const { docs: cases } = await payload.find({
    collection: 'cases',
    select: {
      slug: true,
      title: true,
      excerpt: true,
      services: true,
      websiteUrl: true,
      cover: true,
    },
    sort: '-createdAt',
  })

  return (
    <>
      <HeroSection/>
      <ServicesSection/>
      <WhyUsSection/>
      <CasesSection cases={cases}/>
      <PostsSection/>
      <ContactSection/>
    </>
  )
}

export default HomePage
