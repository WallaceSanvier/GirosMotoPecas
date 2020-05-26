import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Carousel } from "react-bootstrap"

import { Container, Divisoria, SlideStyled } from "./styled"

const SlideView = props => {
  const {
    bombasubmersa01,
    ferramenta02,
    ferramenta10,
    motobomba02,
    ferramenta05,
  } = useStaticQuery(graphql`
    query {
      bombasubmersa01: file(relativePath: { eq: "bombasubmersa-01.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1200, maxHeight: 1500) {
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
      ferramenta10: file(relativePath: { eq: "ferramenta-10.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1100, maxHeight: 1100) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }

      motobomba02: file(relativePath: { eq: "motobomba-02.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1350, maxHeight: 1500) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      ferramenta05: file(relativePath: { eq: "ferramenta-05.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1200, maxHeight: 1200) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
    }
  `)
  return (
    <>
      <Container>
        <Divisoria>
          <div className="nome-divisoria">
            <h2>Disponível para Locações</h2>
          </div>
        </Divisoria>

        <SlideStyled>
          <div className="slide-container">
            <Carousel className="carousel">
              <Carousel.Item>
                <Img
                  fluid={bombasubmersa01.childImageSharp.fluid}
                  alt="Bomba Submersivel"
                />
              </Carousel.Item>
              <Carousel.Item>
                <Img
                  fluid={ferramenta02.childImageSharp.fluid}
                  alt="Furadeira"
                />
              </Carousel.Item>
              <Carousel.Item>
                <Img
                  fluid={ferramenta10.childImageSharp.fluid}
                  alt="Ferramenta de corte"
                />
              </Carousel.Item>
              <Carousel.Item>
                <Img
                  fluid={motobomba02.childImageSharp.fluid}
                  alt="Britadeira"
                />
              </Carousel.Item>
              <Carousel.Item>
                <Img
                  fluid={ferramenta05.childImageSharp.fluid}
                  alt="Britadeira"
                />
              </Carousel.Item>
            </Carousel>
          </div>
        </SlideStyled>
      </Container>
    </>
  )
}

export default SlideView
