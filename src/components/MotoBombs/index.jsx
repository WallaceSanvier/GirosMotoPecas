import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Container } from "./styled"

export default function MotoBombs() {
  const { motobomba01, motobomba02 } = useStaticQuery(graphql`
    query {
      motobomba01: file(relativePath: { eq: "motobomba-01.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1200, maxHeight: 1248) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      motobomba02: file(relativePath: { eq: "motobomba-02.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1350, maxHeight: 1400) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
    }
  `)
  return (
    <>
      <Container>
        <div className="grid-container">
          <div className="card">
            <Img
              className="products-image"
              fluid={motobomba01.childImageSharp.fluid}
              alt="Motobomba"
            />
            <h4>MotoBombas a Diesel</h4>
            <p>Vários modelos disponíveis!</p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={motobomba02.childImageSharp.fluid}
              alt="Motobomba"
            />
            <h4>MotoBombas</h4>
            <p>Vários modelos disponíveis!</p>
          </div>
        </div>
      </Container>
    </>
  )
}
