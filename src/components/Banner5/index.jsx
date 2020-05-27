import React from "react"

import BackgroundImage from "gatsby-background-image"
import { useStaticQuery, graphql } from "gatsby"

import { Container } from "./styled"

export default function Banner5(props) {
  const { bannerimage02 } = useStaticQuery(graphql`
    query {
      bannerimage02: file(relativePath: { eq: "bannerimage02.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 2200, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
    }
  `)
  return (
    <>
      <Container>
        <BackgroundImage
          className="masthead"
          fluid={bannerimage02.childImageSharp.fluid}
          fadeIn
        >
          <div className="black-overlay">
            <div className="content-box">
              <h1>Giros Moto Peças</h1>
              <h2>Oficina Mecânica e Loja de Peças e Acessórios para Motos.</h2>
            </div>
          </div>
        </BackgroundImage>
      </Container>
    </>
  )
}
