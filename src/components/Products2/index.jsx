import React from "react"
import { Link } from "gatsby"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Container } from "./styled"

export default function Products2() {
  const handleClick = () =>
    document.querySelector(".grid-container").scrollIntoView({
      behavior: "smooth",
    })

  const { bombasubmersa01, motobomba02, ferramenta02 } = useStaticQuery(graphql`
    query {
      bombasubmersa01: file(relativePath: { eq: "bombasubmersa-01.jpg" }) {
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
      ferramenta02: file(relativePath: { eq: "ferramenta-02.jpg" }) {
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
            <div class="container">
              <h4>Bombas Submersíveis</h4>
              <p>Bombas Submersíveis</p>
            </div>
            <Link to="/bombs">
              <button onClick={() => handleClick()}>Ver Produtos</button>
            </Link>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={motobomba02.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <div class="container">
              <h4>MotoBombas em Geral</h4>
              <p>MotoBombas em Geral!</p>
            </div>
            <Link to="/motobombs">
              <button onClick={() => handleClick()}>Ver Produtos</button>
            </Link>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={ferramenta02.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <div class="container">
              <h4>Ferramentas Elétricas</h4>
              <p>Ferramentas em Geral!</p>
            </div>
            <Link to="/tools">
              <button onClick={() => handleClick()}>Ver Produtos</button>
            </Link>
          </div>
        </div>
      </Container>
    </>
  )
}
