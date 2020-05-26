import styled from "styled-components"

export const Container = styled.div`
  max-width: 100%;
  margin: 0 auto;

  .navbar-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    max-width: 1200px;
    margin: auto;
    overflow-x: hidden;
  }
`

export const Navigation = styled.nav`
  * {
    margin: 0px;
    padding: 0px;
    text-decoration: none !important;
  }

  h1 {
    font-size: 30px;
    color: black;
    padding-top: 23px;
  }

  nav {
    position: fixed;
    z-index: 10;
    width: 100%;
    max-width: 1300px;
    border-radius: 10px;
  }
  .btn {
    flex: 1;
  }

  .logo img {
    display: block;
    max-width: 60px;
    max-width: 60px;
    border-radius: 5px;
  }
  .nome-logo .logo {
    display: block;
  }

  .bar {
    margin: 8px;
    height: 4px;
    color: black;
    background: black;
  }

  .logo-btn {
    background: #0b0b61;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid black;
    width: 90%;
    max-width: 800px;
    margin: auto;
    border-radius: 10px;
  }

  ul {
    list-style: none;
    height: 0px;
    overflow: hidden;
    transition: all 0.5s ease;
    position: relative;
  }

  li {
    position: relative;
  }

  .showNav {
    height: 400px;
  }

  ul li a {
    background: #0b0b61;
    display: block;
    color: white;
    padding-top: 15px;
    font-size: 23px;
    height: 60px;
    text-align: center;
    position: relative;
  }

  ul li a:hover {
    background: yellow;
    color: black;
    height: 60px;
    border-radius: 15px;
  }

  img {
    float: left;
  }
  @media screen and (min-width: 1249px) {
    nav {
      background: #0b0b61;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 20px;
      position: fixed;
    }
    .btn {
      display: none;
      background: #0b0b61;
    }
    .logo img {
      display: block;
      max-width: 100px;
      max-width: 100px;
      border-radius: 5px;
    }
    ul {
      display: flex;
      height: auto;
    }
    .showNav {
      height: auto;
    }
    .logo-btn {
      border: none;
    }
    ul li a:hover {
      background: #f4fa58;
      color: black;
      border-radius: 15px;
    }
    h1 {
      font-size: 60px;
    }
  }
  /*responsive mode */
`
