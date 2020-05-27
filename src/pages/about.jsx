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
        description="Oficina Mecânica e Loja de Peças e Acessórios para Motos.Fazer Revisão Geral,Consertar ou manuntenção na moto."
      />
      <About />
      <Address />
    </Layout>
  )
}
