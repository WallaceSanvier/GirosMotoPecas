import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"
import Banner5 from "../components/Banner5"
import GearGrid from "../components/GearGrid"
import Divisor from "../components/Divisor"
import ServicePage from "../components/ServicePage"
import Address from "../components/Address"

export default function gears() {
  return (
    <Layout>
      <SEO
        title="Comprar ou Consertar, peças de Moto em Goiânia"
        lang="en"
        description="Oficina Mecânica e Loja de Peças e Acessórios para Motos.Fazer Revisão Geral,Consertar ou manuntenção na moto."
      />
      <Banner5 autofocus />
      <GearGrid />
      <Divisor />
      <ServicePage />
      <Address />
    </Layout>
  )
}
