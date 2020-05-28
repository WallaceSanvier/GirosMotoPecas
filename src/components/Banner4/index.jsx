import React from "react"

import BackgroundImage from "gatsby-background-image"
import { useStaticQuery, graphql } from "gatsby"

import { Container } from "./styled"

export default function Banner4(props) {
  const { bannerimage04 } = useStaticQuery(graphql`
    query {
      bannerimage04: file(relativePath: { eq: "bannerimage04.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1500, maxHeight: 1000) {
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
          fluid={bannerimage04.childImageSharp.fluid}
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
