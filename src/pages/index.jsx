import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"

import ServiceGrid from "../components/ServiceGrid"
import Address from "../components/Address"

import SlideView from "../components/SlideView"
import Banner from "../components/Banner"
import Products from "../components/Products"
const IndexPage = () => {
  return (
    <Layout>
      <SEO
        title="Locaçao de Bombas e Ferramentas em Goiânia"
        lang="en"
        description="Locaçao, Conserto e Vendas de Bombas Submersas e Ferramentas.Alugar ou Consertar bombas em Goiânia"
      />

      <Banner />
      <ServiceGrid />
      <Products />
      <SlideView />
      <Address />
    </Layout>
  )
}

export default IndexPage
