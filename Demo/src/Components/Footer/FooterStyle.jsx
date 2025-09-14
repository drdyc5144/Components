import styled from "styled-components";

export const Footer_Container = styled.div`
  width: 100%;
  height: 50vh;
  background-color: #f7f7f7;
  display: flex;
  justify-content: center;

  @media only screen and (max-width: 768px) {
    flex-direction: column;
    height: auto;
    padding: 1.5rem 1rem;
    align-items: center;
  }
`;

export const FooterLeft = styled.div`
  width: 50%;
  height: 40vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-bottom: 1px solid #b8b5b5;

  .logo_footer {
    display: flex;
    align-items: center;
    gap: 1rem;

    img {
      cursor: pointer;
    }
  }
  p {
    margin-top: 1rem;
    width: 65%;
    line-height: 1.5rem;
    font-size: 1.2rem;
    color: #7b7b7b;
  }
  .icon-holder {
    display: flex;
    margin-top: 1rem;
    gap: 1rem;
    font-size: 1rem;

    & div {
      background-color: transparent;
      width: 2.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 2.5rem;
      cursor: pointer;
      border-radius: 1.5rem;
      border: 0.01rem solid #b8b5b5;
    }
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
    align-items: center;
    text-align: center;

    p {
      width: 100%;
      font-size: 1rem;
    }

    .icon-holder {
      justify-content: center;
    }
  }
`;

export const FooterRight = styled.div`
  width: 35%;
  height: 40vh;
  display: flex;
  gap: 4rem;
  border-bottom: 1px solid #b8b5b5;

  h1 {
    font-size: 1.2em;
    line-height: 2rem;
  }
  ul {
    list-style: none;
  }
  li {
    margin-top: 0.9rem;
    color: #7b7b7b;
    font-size: 0.9rem;
    cursor: pointer;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
    justify-content: space-around;
    margin-top: 1.5rem;

    h1 {
      font-size: 1rem;
    }
    li {
      font-size: 0.85rem;
    }
  }
`;
