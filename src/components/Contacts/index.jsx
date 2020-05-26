import React, { Component } from "react"
import { trackCustomEvent, OutboundLink } from "gatsby-plugin-google-analytics"

import { Contact } from "./styled"

import * as Styled from "../Icons/styled"

class Contacts extends Component {
  render() {
    return (
      <>
        <Contact>
          <div className="container">
            <div className="row">
              <div className="col-12 py-4"></div>
              <div className="col-12">
                <ul class="list-group">
                  <li class="list-group-item">
                    <Styled.MotorcycleWrapper /> TELE ENTREGAS:
                  </li>

                  <li class="list-group-item">
                    <OutboundLink
                      onClick={e => {
                        trackCustomEvent({
                          category: "Custom Button",
                          action: "Click",
                          label: "Botao do Whatsapp",
                        })
                      }}
                      href="https://wa.me/5562985087244?text=Saudações!%20Solicito%20o%20seu%20atendimento."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Styled.WhatsappWrapper /> (62) 98508-7244
                    </OutboundLink>
                  </li>

                  <li class="list-group-item">
                    <Styled.OldPhoneWrapper />
                    (62) 3261-4000
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Contact>
      </>
    )
  }
}

export default Contacts
