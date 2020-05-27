import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Container } from "./styled"

export default function SubBombs() {
  const {
    gear02,
    gear03,
    gear04,
    gear05,
    gear06,
    gear07,
    gear08,
  } = useStaticQuery(graphql`
    query {
      gear02: file(relativePath: { eq: "gear02.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1200, maxHeight: 1248) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      gear03: file(relativePath: { eq: "gear03.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1600, maxHeight: 1650) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      gear04: file(relativePath: { eq: "gear04.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1400, maxHeight: 1450) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      gear05: file(relativePath: { eq: "gear05.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      gear06: file(relativePath: { eq: "gear06.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      gear07: file(relativePath: { eq: "gear07.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      gear08: file(relativePath: { eq: "gear08.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1000, maxHeight: 1050) {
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
              fluid={gear02.childImageSharp.fluid}
              alt="Kit Relação Max"
            />
            <h2>Kit Relação Max</h2>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={gear03.childImageSharp.fluid}
              alt="Kit Relação Vaz"
            />
            <h2>Kit Relação Vaz</h2>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={gear04.childImageSharp.fluid}
              alt="Kit Relação Riffel"
            />
            <h2>Kit Relação RIFFEL</h2>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={gear05.childImageSharp.fluid}
              alt="Kit Relação KMC"
            />
            <h2>Kit Relação KMC</h2>
          </div>

          <div className="card">
            <Img
              className="products-image"
              fluid={gear06.childImageSharp.fluid}
              alt="Pneu Pirelli"
            />
            <h2>Pneu Pirelli</h2>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={gear07.childImageSharp.fluid}
              alt="Pneu Pirelli"
            />
            <h2>Pneu Michelin</h2>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={gear08.childImageSharp.fluid}
              alt="Pneu Vipal"
            />
            <h2>Pneu VIPAL</h2>
          </div>
        </div>
      </Container>
    </>
  )
}
