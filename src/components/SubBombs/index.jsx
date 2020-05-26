import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Container } from "./styled"

export default function SubBombs() {
  const {
    bombasubmersa01,
    bombasubmersa02,
    bombasubmersa03,
  } = useStaticQuery(graphql`
    query {
      bombasubmersa01: file(relativePath: { eq: "bombasubmersa-01.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1200, maxHeight: 1248) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      bombasubmersa02: file(relativePath: { eq: "bombasubmersa-02.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1350, maxHeight: 1400) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      bombasubmersa03: file(relativePath: { eq: "bombasubmersa-03.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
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
              fluid={bombasubmersa01.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Bombas Submersíveis</h4>
            <p>Vários modelos disponíveis!</p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={bombasubmersa02.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Bombas Submersíveis</h4>
            <p>Vários modelos disponíveis!</p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={bombasubmersa03.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Acessórios</h4>
            <p>Vários items disponíveis!</p>
          </div>
        </div>
      </Container>
    </>
  )
}
