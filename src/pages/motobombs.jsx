import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"
import MotoBombs from "../components/MotoBombs"
import Banner4 from "../components/Banner4"
import Divisor from "../components/Divisor"
import Products2 from "../components/Products2"
import Address from "../components/Address"

export default function tools() {
  return (
    <Layout>
      <SEO
        title="Locação de MotoBombas em Goiânia"
        lang="en"
        description="Locações de MotoBombas e Bombas Submersas em Goiânia"
      />
      <Banner4 autofocus />
      <MotoBombs />
      <Divisor />
      <Products2 />
      <Address />
    </Layout>
  )
}
