import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"
import About from "../components/About"
import Address from "../components/Address"

export default function about() {
  return (
    <Layout>
      <SEO
        title="Sobre nós"
        lang="en"
        description="Locaçao e Conserto de Bombas Submersas e Ferramentas.Alugar ou Consertar Bombas Submersas em Goiânia"
      />
      <About />
      <Address />
    </Layout>
  )
}
