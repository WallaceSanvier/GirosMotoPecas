import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

import { Container, Sobre } from "./styled"
import * as Styled from "../Icons/styled"

const About = () => {
  const { universo } = useStaticQuery(graphql`
    query {
      universo: file(relativePath: { eq: "logo.png" }) {
        childImageSharp {
          fluid(maxWidth: 1150, maxHeight: 250) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
    }
  `)

  return (
    <>
      <Container>
        <div className="about-container">
          <Sobre>
            <header className="masthead">
              <Img
                className="img"
                fluid={universo.childImageSharp.fluid}
                alt="Universo Locações de Bombas"
                autofocus
              />
            </header>
            <div className="card-section">
              <h2>
                <Styled.CreditCardWrapper />
                Cartões de Créditos
              </h2>
              <p>
                Neste momento de quarentena e durante todo o mês de abril
                estaremos comercializando o gás com parcelamento em até 3X no
                cartão. Sem juros.
              </p>
            </div>
            <div className="Education-section">
              <h2>
                <Styled.ShutterSpeedWrapper />
                Rapidez
              </h2>
              <p>
                Contamos com a agilidade de uma equipe qualificada para oferecer
                eficiência para você e sua Empresa.
              </p>
            </div>
            <div className="Testimonials-section">
              <h2>
                <Styled.AwardWrapper />
                Missão
              </h2>

              <p>
                A marca Universo Locações de Bombas e Ferramentas chegou no
                mercado para dominar com produtos de qualidade e atendimento que
                cativa o cliente.
              </p>

              <p>
                A empresa leva consigo, uma equipe qualificada para melhor a
                tender a necessidade de todos os clientes, tirando todas as
                dúvidas e oferecendo as melhores ferramentas para a locação, de
                um jeito amigável e claro.
              </p>

              <p>
                Seja em obras ou reformas de residências e comércios, os nossos
                equipamentos tornam tudo mais rápido e fácil. Garantimos a
                qualidade em nossos serviços, com uma forma rápida na entrega e
                na retirada das ferramentas.
              </p>

              <p>
                Trabalhamos com produtos de primeira linha, para sempre oferecer
                um ótimo atendimento, para não causar nenhum transtorno e
                desconforto ao nosso cliente.
              </p>

              <p>
                Gostaríamos muito de lhe conhecer pessoalmente, então venha nos
                fazer uma visita!
              </p>
            </div>
            <div className="Contact-section">
              <h2>
                <Styled.HeartsWrapper /> Valores
              </h2>
              <ul className="social">
                <li>
                  <p> Respeito com o cliente;</p>
                </li>
                <li>
                  <p> Transparência;</p>
                </li>
                <li>
                  <p> Excelência no atendimento.</p>
                </li>
              </ul>
            </div>
          </Sobre>
        </div>
      </Container>
    </>
  )
}

export default About
