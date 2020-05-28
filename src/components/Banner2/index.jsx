import React from "react"

import BackgroundImage from "gatsby-background-image"
import { useStaticQuery, graphql } from "gatsby"

import { Container } from "./styled"

export default function Banner2(props) {
  const { bannerimage06 } = useStaticQuery(graphql`
    query {
      bannerimage06: file(relativePath: { eq: "bannerimage06.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 2000, maxHeight: 1500) {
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
          fluid={bannerimage06.childImageSharp.fluid}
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
