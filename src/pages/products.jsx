import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"

import Banner2 from "../components/Banner2"

import Products2 from "../components/Products2"
import Address from "../components/Address"

export default function products() {
  return (
    <Layout>
      <SEO
        title="Locaçao de Bombas Submersas"
        lang="en"
        description="Aluguel e Conserto de Bombas Submersas e Ferramentas.Alugar ou Consertar Bombas Submersas em Goiânia"
      />

      <Banner2 autofocus />
      <Products2 />
      <Address />
    </Layout>
  )
}
