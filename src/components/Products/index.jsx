import React from "react"
import { Link } from "gatsby"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Container } from "./styled"

export default function Products() {
  const { gear01, acessorie01, service01 } = useStaticQuery(graphql`
    query {
      gear01: file(relativePath: { eq: "gear01.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1500, maxHeight: 1500) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      acessorie01: file(relativePath: { eq: "acessorie01.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1350, maxHeight: 1400) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      service01: file(relativePath: { eq: "service01.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1500, maxHeight: 1500) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
    }
  `)
  return (
    <>
      <Container>
        <div className="grid-container top">
          <div className="card">
            <Img
              className="products-image"
              fluid={gear01.childImageSharp.fluid}
              alt="Kit Relação"
            />
            <div class="container">
              <h4>Peças em Geral!</h4>
              <p>Trabalhamos com várias marcas!</p>
            </div>
            <Link to="/bombs">
              <button>Ver Peças</button>
            </Link>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={acessorie01.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <div class="container">
              <h4>Acessórios em Geral!</h4>
              <p>Capacetes,Bauletos e muito mais!</p>
            </div>
            <Link to="/motobombs">
              <button>Ver Acessórios</button>
            </Link>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={service01.childImageSharp.fluid}
              alt="Troca de Oleo"
            />
            <div class="container">
              <h4>Serviços</h4>
              <p>Vários modelos disponíveis!</p>
            </div>
            <Link to="/tools">
              <button>Ver Produtos</button>
            </Link>
          </div>
        </div>
      </Container>
    </>
  )
}
