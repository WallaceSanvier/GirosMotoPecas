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
        title="Comprar ou Consertar, peças de Moto em Goiânia"
        lang="en"
        description="Oficina Mecânica e Loja de Peças e Acessórios para Motos.Fazer Revisão Geral,Consertar ou Manuntenção na moto em Goiânia."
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
