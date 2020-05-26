import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"
import Banner5 from "../components/Banner5"
import SubBombs from "../components/SubBombs"
import Divisor from "../components/Divisor"
import Products2 from "../components/Products2"
import Address from "../components/Address"

export default function bombs() {
  return (
    <Layout>
      <SEO
        title="Locaçao de Bombas Submersas em Goiânia"
        lang="en"
        description="Locaçao,Conserto e Vendas de Bombas Submersas e Ferramentas.Alugar ou Consertar Bombas Submersas em Goiânia"
      />
      <Banner5 autofocus />
      <SubBombs />
      <Divisor />
      <Products2 />
      <Address />
    </Layout>
  )
}
