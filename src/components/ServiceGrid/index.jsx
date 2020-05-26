import React from "react"
import { Link } from "gatsby"
import { useStaticQuery, graphql } from "gatsby"
import { trackCustomEvent, OutboundLink } from "gatsby-plugin-google-analytics"
import Img from "gatsby-image"

import { Container } from "./styled"

function ServiceGrid() {
  const {
    orcamento,
    pecas,
    acessorios,
    zap2,
    sairdoprego,
    qrcode,
  } = useStaticQuery(graphql`
    query {
      orcamento: file(relativePath: { eq: "orcamento.png" }) {
        childImageSharp {
          fluid(maxWidth: 2000, maxHeight: 2000) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      pecas: file(relativePath: { eq: "pecas.png" }) {
        childImageSharp {
          fluid(maxWidth: 2000, maxHeight: 2200) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      acessorios: file(relativePath: { eq: "acessorios.png" }) {
        childImageSharp {
          fluid(maxWidth: 2000, maxHeight: 2100) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      zap2: file(relativePath: { eq: "zap2.jpg" }) {
        childImageSharp {
          fluid(maxWidth: 1000, maxHeight: 1010) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
      sairdoprego: file(relativePath: { eq: "sairdoprego.png" }) {
        childImageSharp {
          fluid(maxWidth: 1982, maxHeight: 2050) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }

      qrcode: file(relativePath: { eq: "qrcode.png" }) {
        childImageSharp {
          fluid(maxWidth: 2000, maxHeight: 2320) {
            ...GatsbyImageSharpFluid_tracedSVG
          }
        }
      }
    }
  `)
  return (
    <Container>
      <div className="container">
        <div className="grid-container">
          <div className="card">
            <OutboundLink
              onClick={e => {
                trackCustomEvent({
                  category: "Custom Button",
                  action: "Click",
                  label: "Botao do Locar Produto",
                })
              }}
              href="https://wa.me/5562991435526?text=Saudações!%20Solicito%20o%20seu%20atendimento."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Img
                className="img"
                fluid={orcamento.childImageSharp.fluid}
                alt="Icone de orcamento"
              />
              <h4>Fazer Orçamento</h4>
            </OutboundLink>
          </div>

          <div className="card">
            <OutboundLink
              onClick={e => {
                trackCustomEvent({
                  category: "Custom Button",
                  action: "Click",
                  label: "Botao de Solicitar Conserto",
                })
              }}
              href="https://wa.me/5562999527090?text=Saudações!%20Solicito%20o%20seu%20atendimento."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Img
                className="img"
                fluid={pecas.childImageSharp.fluid}
                alt="Icone de pecas"
              />
              <h4>Peças</h4>
            </OutboundLink>
          </div>
          <div className="card">
            <OutboundLink
              onClick={e => {
                trackCustomEvent({
                  category: "Custom Button",
                  action: "Click",
                  label: "Botao do Locar Produto",
                })
              }}
              href="https://wa.me/5562991435526?text=Saudações!%20Solicito%20o%20seu%20atendimento."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Img
                className="img"
                fluid={acessorios.childImageSharp.fluid}
                alt="Locaçao"
              />
              <h4>Acessórios</h4>
            </OutboundLink>
          </div>

          <div className="card">
            <OutboundLink
              onClick={e => {
                trackCustomEvent({
                  category: "Custom Button",
                  action: "Click",
                  label: "Botao de Fale Conosco",
                })
              }}
              href="https://wa.me/5562991435526?text=Saudações!%20Solicito%20o%20seu%20atendimento."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Img
                className="img"
                fluid={zap2.childImageSharp.fluid}
                alt="Whatsapp"
              />
              <h4>Fale Conosco</h4>
            </OutboundLink>
          </div>

          <Link to="/products">
            <div className="card">
              <Img
                className="img"
                fluid={sairdoprego.childImageSharp.fluid}
                alt="chama azul"
              />
              <h4>Sair do Prego</h4>
            </div>
          </Link>
          <div className="card">
            <Img
              className="img"
              fluid={qrcode.childImageSharp.fluid}
              alt="Qr code"
            />
            <h4>Entrar no App</h4>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default ServiceGrid
