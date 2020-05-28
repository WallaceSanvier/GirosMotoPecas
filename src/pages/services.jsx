import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"

import Banner4 from "../components/Banner4"

import ServicePage from "../components/ServicePage"

import Divisor from "../components/Divisor"
import Products2 from "../components/Products2"
import Address from "../components/Address"

export default function Services() {
  return (
    <Layout>
      <SEO
        title="Comprar ou Consertar, peças de Moto em Goiânia"
        lang="en"
        description="Oficina Mecânica e Loja de Peças e Acessórios para Motos.Fazer Revisão Geral,Consertar ou manuntenção na moto."
      />

      <Banner4 autofocus />
      <ServicePage />
      <Divisor />
      <Products2 />
      <Address />
    </Layout>
  )
}
