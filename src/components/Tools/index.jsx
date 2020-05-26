import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Container } from "./styled"

export default function Tools() {
  const {
    ferramenta01,
    ferramenta02,
    ferramenta03,
    ferramenta04,
    ferramenta05,
    ferramenta06,
    ferramenta07,
    ferramenta08,
    ferramenta09,
    ferramenta10,
  } = useStaticQuery(graphql`
    query {
      ferramenta01: file(relativePath: { eq: "ferramenta-01.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1200, maxHeight: 1248) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      ferramenta02: file(relativePath: { eq: "ferramenta-02.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1350, maxHeight: 1400) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      ferramenta03: file(relativePath: { eq: "ferramenta-03.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      ferramenta04: file(relativePath: { eq: "ferramenta-04.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      ferramenta05: file(relativePath: { eq: "ferramenta-05.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      ferramenta06: file(relativePath: { eq: "ferramenta-06.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      ferramenta07: file(relativePath: { eq: "ferramenta-07.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      ferramenta08: file(relativePath: { eq: "ferramenta-08.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      ferramenta09: file(relativePath: { eq: "ferramenta-09.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1250, maxHeight: 1300) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      ferramenta10: file(relativePath: { eq: "ferramenta-10.jpeg" }) {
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
              fluid={ferramenta01.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Esmerilhadeiras</h4>
            <p>
              Marcas: <br />
              -Bosch <br />
              -DeWALT
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={ferramenta02.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Furadeiras</h4>
            <p>
              Marcas: <br />
              -Bosch <br />
              -DeWALT
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={ferramenta03.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Lixadeiras Orbitais</h4>
            <p>
              Marcas: <br />
              -Bosch <br />
              -DeWALT
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={ferramenta04.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Marteletes</h4>
            <p>
              Marcas: <br />
              -Bosch <br />
              -DeWALT
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={ferramenta05.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Marteletes</h4>
            <p>
              Marcas: <br />
              -Bosch <br />
              -DeWALT
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={ferramenta06.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Esmerilhadeira Angular</h4>
            <p>
              Marcas: <br />
              -Bosch <br />
              -DeWALT
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={ferramenta07.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>cortador</h4>
            <p>
              Marcas: <br />
              -Bosch <br />
              -DeWALT
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={ferramenta08.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Policortes</h4>
            <p>
              Marcas: <br />
              -Bosch <br />
              -DeWALT
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={ferramenta09.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Serras de Bancada</h4>
            <p>
              Marcas: <br />
              -Bosch <br />
              -DeWALT
            </p>
          </div>
          <div className="card">
            <Img
              className="products-image"
              fluid={ferramenta10.childImageSharp.fluid}
              alt="Bomba Submersivel"
            />
            <h4>Serra Mármores</h4>
            <p>
              Marcas: <br />
              -Bosch <br />
              -DeWALT
            </p>
          </div>
        </div>
      </Container>
    </>
  )
}
