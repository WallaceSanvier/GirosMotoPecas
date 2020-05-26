import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"
import Tools from "../components/Tools"
import Banner3 from "../components/Banner3"
import Products2 from "../components/Products2"
import Divisor from "../components/Divisor"
import Address from "../components/Address"

export default function tools() {
  return (
    <Layout>
      <SEO
        title="Locação de Ferramentas e bombas em Geral em Goiânia"
        lang="en"
        description="Aluguel e Conserto de Bombas Submersas e Ferramentas.Alugar ou Consertar Bombas Submersas em Goiânia"
      />

      <Banner3 autofocus />

      <Tools />
      <Divisor />
      <Products2 />
      <Address />
    </Layout>
  )
}
