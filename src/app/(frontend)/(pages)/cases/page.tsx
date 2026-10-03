/* ======================================================================== */
/* IMPORTAÇÃO DE SEÇÕES */
import CasesSection from "./components/CasesSection"
import PostsSection from "@/components/sections/PostsSection"

/* ======================================================================== */
/* METADADOS */
export const metadata = {
  title: 'Cases',
}

function CasesPage() {
  return (
    <>
      <CasesSection/>
      <PostsSection/>
    </>
  )
}

export default CasesPage
