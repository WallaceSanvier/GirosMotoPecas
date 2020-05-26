import styled from "styled-components"

export const Contact = styled.div`
  display: flex;

  ul {
    padding-top: 20px;
  }
  li {
    font-size: 15px;
  }

  p {
    font-size: 20px;
  }

  img {
    padding-right: 25px;
    max-width: 300px;
  }

  .qrcode {
    padding-left: 35%;
  }

  @media screen and (min-width: 1025px) {
    ul {
      padding-top: 50px;
    }

    li {
      font-size: 40px;
    }
  }

  @media (max-width: 650px) {
    .qrcode {
      display: none;
    }
  }
`
