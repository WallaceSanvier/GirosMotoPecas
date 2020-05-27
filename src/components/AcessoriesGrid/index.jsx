import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Container } from "./styled"

export default function AcessoriesGrid() {
  const {
    acessorie01,
    acessorie02,
    acessorie03,
    acessorie04,
    acessorie05,
    acessorie06,
    acessorie07,
  } = useStaticQuery(graphql`
    query {
      acessorie01: file(relativePath: { eq: "acessorie01.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1200, maxHeight: 1248) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      acessorie02: file(relativePath: { eq: "acessorie02.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1350, maxHeight: 1400) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      acessorie03: file(relativePath: { eq: "acessorie03.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      acessorie04: file(relativePath: { eq: "acessorie04.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      acessorie05: file(relativePath: { eq: "acessorie05.png" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      acessorie06: file(relativePath: { eq: "acessorie06.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid
          }
        }
      }
      acessorie07: file(relativePath: { eq: "acessorie07.png" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid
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
              fluid={acessorie01.childImageSharp.fluid}
              alt="Capacete"
            />
            <h2>Capacetes</h2>
            <p>
              -San Marino(Taurus) <br />
              -Tork <br />
              -GOW
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={acessorie02.childImageSharp.fluid}
              alt="Capacete GoW"
            />
            <h2>Capacetes GOW</h2>
            <p style={{ color: "red" }}>
              Promoção!
              <br />
              Por apenas 69,90 Reais!
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={acessorie03.childImageSharp.fluid}
              alt="Bauleto Taurus"
            />
            <h2>Bauletos Taurus</h2>
            <p>Vários Tamanhos</p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={acessorie04.childImageSharp.fluid}
              alt="Bauleto Gow"
            />
            <h2>Bauletos GOW</h2>
            <p>Vários Tamanhos</p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={acessorie05.childImageSharp.fluid}
              alt="Bauleto Gow"
            />
            <h2>Bauletos GOW</h2>
            <p>Vários Tamanhos</p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={acessorie06.childImageSharp.fluid}
              alt="Bauleto Gow"
            />
            <h2>Capas de Chuva</h2>
            <p>Pantaneiro</p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={acessorie07.childImageSharp.fluid}
              alt="Luvas"
            />
            <h2>Luvas</h2>
            <p>Várias Marcas</p>
          </div>
        </div>
      </Container>
    </>
  )
}
