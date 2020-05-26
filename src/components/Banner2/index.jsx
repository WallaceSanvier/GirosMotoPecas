import React from "react"

import BackgroundImage from "gatsby-background-image"
import { useStaticQuery, graphql } from "gatsby"

import { Container } from "./styled"

export default function Banner2(props) {
  const { bannerimage02 } = useStaticQuery(graphql`
    query {
      bannerimage02: file(relativePath: { eq: "bannerimage02.jpg" }) {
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
          fluid={bannerimage02.childImageSharp.fluid}
          fadeIn
        >
          <div className="black-overlay">
            <div className="content-box">
              <h1>Universo</h1>
              <h2>Locações de Bombas e Ferramentas</h2>
            </div>
          </div>
        </BackgroundImage>
      </Container>
    </>
  )
}
