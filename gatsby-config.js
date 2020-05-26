require("dotenv/config")

module.exports = {
  siteMetadata: {
    title: `Universo Locações de Bombas e Ferramentas`,
    description: `Locaçao, Conserto e Vendas de Bombas Submersas e Ferramentas.Alugar ou Consertar bombas em Goiânia`,
    author: `wallacesanvier`,
    copyright: `© Copyright - Todos os Direitos Reservados`,
    siteUrl: "https://www.universolocacoesdebombas.com.br",
    socialMedia: {
      facebook: "/",
      instagram: "/",
    },
  },
  plugins: [
    {
      resolve: `gatsby-plugin-google-analytics`,
      options: {
        trackingId: process.env.TRACKING_ID,
        head: true,
        anonymize: true,
        respectDNT: true,
        pageTransitionDelay: 0,
      },
    },
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-sass`,
    `gatsby-plugin-styled-components`,
    `gatsby-plugin-sitemap`,

    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `imagesServices`,
        path: `${__dirname}/src/imagesServices`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `imagesGears`,
        path: `${__dirname}/src/imagesGears`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `imagesAcessories`,
        path: `${__dirname}/src/imagesAcessories`,
      },
    },
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,

    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Universo Locações`,
        short_name: `UniversoLocações`,
        start_url: `/`,
        background_color: `#f4f4f4`,
        theme_color: `#f4f4f4`,
        display: `minimal-ui`,
        icon: `src/images/logo.jpeg`,
        // This path is relative to the root of the site.
      },
    },
    // this (optional) plugin enables Progressive Web App + Offline functionality
    // To learn more, visit: https://gatsby.dev/offline
    `gatsby-plugin-offline`,
  ],
}
