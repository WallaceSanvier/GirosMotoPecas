import styled from "styled-components"

export const Container = styled.div`
  position: relative;

  .grid-container {
    display: grid;
    padding-left: 5%;
    padding-top: 5%;
    padding-bottom: 5%;
    grid-template-columns: 1fr;
    grid-gap: 10px;
    max-width: 65%;
    position: relative;
  }

  .card {
    border-width: medium;
    border-style: solid;
    border-color: lightgrey;
    border-radius: 4px;
    position: relative;
  }
  button {
    background: #00bfff;
    color: white;
  }
  button:hover {
    background: blue;
  }
  h2,
  p {
    text-align: center;
    font-size: 100%;
  }

  @media screen and (min-width: 760px) {
    .grid-container {
      grid-template-columns: 1fr 1fr;
    }
  }
  @media screen and (min-width: 900px) {
    .grid-container {
      grid-template-columns: 1fr 1fr 1fr;
      max-width: 700px;
      padding-left: 62px;
    }
  }
  @media screen and (min-width: 1020px) {
    .grid-container {
      grid-template-columns: 1fr 1fr 1fr;
      max-width: 700px;
      padding-left: 11%;
    }
  }

  @media screen and (min-width: 1400px) {
    .grid-container {
      grid-template-columns: 1fr 1fr 1fr 1fr;
      max-width: 1200px;
      padding-left: 19%;
    }
  }
`
