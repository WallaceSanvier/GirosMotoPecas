import React from "react"

import BackgroundImage from "gatsby-background-image"
import { useStaticQuery, graphql } from "gatsby"

import { Container } from "./styled"

export default function Banner3(props) {
  const { bannerimage03 } = useStaticQuery(graphql`
    query {
      bannerimage03: file(relativePath: { eq: "bannerimage03.jpg" }) {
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
          fluid={bannerimage03.childImageSharp.fluid}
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
