import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"
import Banner3 from "../components/Banner3"
import AcessoriesGrid from "../components/AcessoriesGrid"
import Divisor from "../components/Divisor"
import ServicePage from "../components/ServicePage"
import Address from "../components/Address"

export default function gears() {
  return (
    <Layout>
      <SEO
        title="Locaçao de Bombas Submersas em Goiânia"
        lang="en"
        description="Locaçao,Conserto e Vendas de Bombas Submersas e Ferramentas.Alugar ou Consertar Bombas Submersas em Goiânia"
      />
      <Banner3 autofocus />
      <AcessoriesGrid />
      <Divisor />
      <ServicePage />
      <Address />
    </Layout>
  )
}
