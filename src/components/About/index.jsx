import React from "react"

import { Container } from "./styled"
import * as Styled from "../Icons/styled"

const About = () => {
  return (
    <>
      <Container>
        <div className="flex-container">
          <div className="card">
            <h2>
              <Styled.CreditCardWrapper /> Parcelamos!
            </h2>
            <p style={{ color: "red" }}>
              Parcelamentos em até 3X no cartão. Sem juros.
            </p>
          </div>
          <div className="card">
            <h2>
              <Styled.ShutterSpeedWrapper /> Rapidez
            </h2>
            <p>
              Contamos com a agilidade de uma equipe qualificada para oferecer
              suporte aos nossos clientes
            </p>
          </div>
          <div className="card">
            <h2>
              <Styled.AwardWrapper /> Missão
            </h2>

            <p>
              A empresa leva consigo, uma equipe qualificada para melhor a
              tender a necessidade de todos os clientes, tirando todas as
              dúvidas e oferecendo as melhores Peças e Ferramentas para a
              manutenção da sua moto.
            </p>

            <p>
              Gostaríamos muito de lhe conhecer pessoalmente, então venha nos
              fazer uma visita!
            </p>
          </div>
          <div className="card">
            <h2>
              <Styled.HeartsWrapper /> Valores
            </h2>

            <p> Respeito com o cliente;</p>

            <p> Transparência;</p>

            <p>Serviços com Excelência.</p>
          </div>
        </div>
      </Container>
    </>
  )
}

export default About
