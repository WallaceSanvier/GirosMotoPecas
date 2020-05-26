import React from "react"

import BackgroundImage from "gatsby-background-image"
import { useStaticQuery, graphql } from "gatsby"

import { Container } from "./styled"

export default function Banner(props) {
  const { bannerimage01 } = useStaticQuery(graphql`
    query {
      bannerimage01: file(relativePath: { eq: "bannerimage01.png" }) {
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
          fluid={bannerimage01.childImageSharp.fluid}
          fadeIn
        >
          <div className="black-overlay">
            <div className="content-box">
              <h1>Giros Moto Peças</h1>
              <h2>Oficina Mecânica e Loja de peças e acessórios para motos.</h2>
            </div>
          </div>
        </BackgroundImage>
      </Container>
    </>
  )
}
