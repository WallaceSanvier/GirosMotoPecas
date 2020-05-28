import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Carousel } from "react-bootstrap"

import { Container, Divisoria, SlideStyled } from "./styled"

const SlideView = props => {
  const { promocao, capadechuva, lavajato02 } = useStaticQuery(graphql`
    query {
      promocao: file(relativePath: { eq: "promocao.png" }) {
        childImageSharp {
          fluid(maxWidth: 1000, maxHeight: 1125) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      capadechuva: file(relativePath: { eq: "capadechuva.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1000, maxHeight: 1125) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      lavajato02: file(relativePath: { eq: "lavajato02.jpeg" }) {
        childImageSharp {
          fluid(maxWidth: 1000, maxHeight: 1125) {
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
            <h2>Veja também</h2>
          </div>
        </Divisoria>

        <SlideStyled>
          <div className="slide-container">
            <Carousel className="carousel">
              <Carousel.Item>
                <Img
                  fluid={promocao.childImageSharp.fluid}
                  alt="tudo em ate 3x sem juros"
                />
              </Carousel.Item>
              <Carousel.Item>
                <Img
                  fluid={capadechuva.childImageSharp.fluid}
                  alt="tudo em ate 3x sem juros"
                />
              </Carousel.Item>
              <Carousel.Item>
                <Img
                  fluid={lavajato02.childImageSharp.fluid}
                  alt="tudo em ate 3x sem juros"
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
