import styled from "styled-components"

export const Container = styled.div`
  margin-top: 2%;
  position: relative;

  .grid-container {
    display: grid;
    padding-bottom: 5%;
    grid-template-columns: 1fr;
    grid-gap: 10px;
    max-width: 60%;
    position: relative;
    float: left;
    padding-left: 5%;
  }

  .card {
    border-width: medium;
    border-style: solid;
    border-color: lightgrey;
    border-radius: 5px;
    position: relative;
  }

  h2,
  p {
    text-align: center;
    font-size: 80%;
  }

  button {
    background: #0b0b61;
    color: white;
    border-radius: 4px;
  }
  button:hover {
    background: #f4fa58;
    color: black;
  }

  @media screen and (min-width: 700px) {
    .grid-container {
      grid-template-columns: 1fr 1fr 1fr;
      max-width: 600px;
    }
  }

  @media screen and (min-width: 1000px) {
    .grid-container {
      max-width: 650px;
    }
  }
`
