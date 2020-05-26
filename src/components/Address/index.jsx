import React, { Component } from "react"
import { trackCustomEvent, OutboundLink } from "gatsby-plugin-google-analytics"

import { Container, Place } from "./styled"

import * as Styled from "../Icons/styled"

class Address extends Component {
  render() {
    return (
      <>
        <Container>
          <div className="grid-container">
            <div>
              <h3>Segunda a Sexta, das 8:00 as 18:00hrs.</h3>

              <div>
                <h4>
                  <Styled.LocationOnWrapper />
                  Av. Independência, N. 1231 - St. Leste Vila Nova
                </h4>
              </div>

              <div>
                <h3>Goiânia - GO, 75645-010</h3>
              </div>

              <div>
                <OutboundLink
                  onClick={e => {
                    trackCustomEvent({
                      category: "Custom Button",
                      action: "Click",
                      label: "Botao do Whatsapp",
                    })
                  }}
                  href="https://wa.me/5562991435526?text=Saudações!%20Solicito%20o%20seu%20atendimento."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h4>
                    <Styled.WhatsappWrapper />
                    Fone:(62) 99143-5526
                  </h4>
                </OutboundLink>
              </div>
              <div>
                <h3>
                  <Styled.OldPhoneWrapper />
                  (62) 3202-1868
                </h3>
              </div>
              <div>
                <h3>
                  <Styled.EmailWrapper />
                  comercial@universolocacoesdebombas.com.br
                </h3>
              </div>
            </div>
          </div>
        </Container>

        <Place>
          <div className="dados-endereco"></div>

          <div className="endereco-google">
            <h2>Google Maps</h2>
          </div>

          <div className="google-maps">
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15288.713327394802!2d-49.2367416!3d-16.6679572!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x34525f9af6801ab5!2sUniverso%20Po%C3%A7os%20Artesianos!5e0!3m2!1spt-BR!2sbr!4v1589825848608!5m2!1spt-BR!2sbr"></iframe>
          </div>
        </Place>
      </>
    )
  }
}

export default Address
