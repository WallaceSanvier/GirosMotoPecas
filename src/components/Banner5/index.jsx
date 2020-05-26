import React from "react"

import BackgroundImage from "gatsby-background-image"
import { useStaticQuery, graphql } from "gatsby"

import { Container } from "./styled"

export default function Banner5(props) {
  const { bannerimage05 } = useStaticQuery(graphql`
    query {
      bannerimage05: file(relativePath: { eq: "bannerimage05.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 2000, maxHeight: 1000) {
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
          fluid={bannerimage05.childImageSharp.fluid}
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
