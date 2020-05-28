import React from "react"
import { Link } from "gatsby"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Container } from "./styled"

export default function ServicePage() {
  const handleClick = () =>
    document.querySelector(".grid-container").scrollIntoView({
      behavior: "smooth",
    })

  const {
    revisaogeral02,
    injecaoeletronica,
    trocadeoleo,
    desempenoderoda,
    eletrica,
    lavajato,
    motonoprego,
  } = useStaticQuery(graphql`
    query {
      revisaogeral02: file(relativePath: { eq: "revisaogeral02.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1300, maxHeight: 1000) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      injecaoeletronica: file(relativePath: { eq: "injecaoeletronica.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1300, maxHeight: 1000) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      trocadeoleo: file(relativePath: { eq: "service01.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1300, maxHeight: 1000) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      desempenoderoda: file(relativePath: { eq: "desempenoderoda.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1300, maxHeight: 1000) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      eletrica: file(relativePath: { eq: "eletrica.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1300, maxHeight: 1000) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      lavajato: file(relativePath: { eq: "lavajato.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1300, maxHeight: 1000) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      motonoprego: file(relativePath: { eq: "motonoprego.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1000, maxHeight: 600) {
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
              fluid={revisaogeral02.childImageSharp.fluid}
              alt="Revisao geral"
            />
            <div class="container">
              <h2>Revisão Geral</h2>
            </div>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={injecaoeletronica.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <div class="container">
              <h2>Injeção Eletrônica</h2>
            </div>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={trocadeoleo.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <div class="container">
              <h2>Troca de Óleo</h2>
            </div>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={desempenoderoda.childImageSharp.fluid}
              alt="Desempeno de roda"
            />
            <div class="container">
              <h2>Desempeno de Roda</h2>
            </div>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={eletrica.childImageSharp.fluid}
              alt="Desempeno de roda"
            />
            <div class="container">
              <h2>Parte Elétrica</h2>
            </div>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={lavajato.childImageSharp.fluid}
              alt="Lava Jato de Moto"
            />
            <div class="container">
              <h2>Lava Jato</h2>
            </div>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={motonoprego.childImageSharp.fluid}
              alt="Moto deu prego"
            />
            <div class="container">
              <h2>Socorremos!</h2>
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}
