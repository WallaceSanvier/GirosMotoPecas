import styled from "styled-components"

export const Container = styled.div`
  max-width: 640px;
  max-width: 100%;
  margin: 0 auto;
  padding-top: 60px;

  .about-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    max-width: 1200px;
    margin: auto;
    overflow-x: hidden;
  }
`

export const Sobre = styled.div`
  body {
    /* Typography Declarations */
    color: #222222;
    font-size: 1em;
    font-family: "Open Sans", "Helvetica Neue", sans-serif;
    display: flex;
  }

  h1 {
    width: 100%;
    color: black;
    background: orange;
  }
  h2 {
    color: #69786c;
  }

  h3 {
    color: white;
  }

  .masthead-heading,
  .masthead-intro {
    color: black;
    text-align: center;
    background: orange;
  }

  .masthead-intro {
    margin-bottom: 0.1em;
  }

  .card-section,
  .Education-section,
  .Testimonials-section,
  .Contact-section {
    max-width: 38em;
    margin-left: auto;
    margin-right: auto;
    padding: 1em;
    font-size: 30px;
  }

  .card-section {
    padding-top: 200px;
  }

  .social {
    padding: 0;
    list-style: none;
  }

  .social > li {
    display: inline-block;
    margin-left: 5px;
    margin-right: 20px;
  }

  .About Me > p,
  .Education > p,
  .Testimonials > p,
  .Contact > p {
    letter-spacing: 0.05em;
  }

  .masthead,
  .img {
    object-fit: cover;
  }
  /**
 * Responsive Design
 */
`
