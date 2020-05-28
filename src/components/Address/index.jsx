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
              <h3>Segunda a Sexta, das 8:00 as 18:30hrs.</h3>
              <h3>Sábado das 8:00 as 14:00hrs.</h3>

              <div>
                <h4>
                  <Styled.LocationOnWrapper />
                  Av. Brasil, Qd:03, L:05 - JD.Cerrado 4
                </h4>
              </div>

              <div>
                <h3>Goiânia - GO,</h3>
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
                  href="https://wa.me/5562991114128?text=Saudações!%20Solicito%20o%20seu%20atendimento."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h4>
                    <Styled.WhatsappWrapper />
                    Fone:(62) 99111-4128
                  </h4>
                </OutboundLink>
              </div>
              <div>
                <h3>
                  <Styled.OldPhoneWrapper />
                  (62) 3577-1451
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
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15288.856482376113!2d-49.42829947148319!3d-16.666165266231847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935e5e4285566ce3%3A0x115d299793fd3ca!2sGiro%20Moto%20Pe%C3%A7as!5e0!3m2!1spt-BR!2sbr!4v1590675227402!5m2!1spt-BR!2sbr"
              title="googlemaps"
            ></iframe>
          </div>
        </Place>
      </>
    )
  }
}

export default Address
