import styled from "styled-components";

export const HeaderContainer = styled.div`
  width: 100%;
  height: 40vh;
  background-color: #f7f7f7;
  display: flex;
  flex-direction: column;

  @media only screen and (max-width: 768px) {
    height: auto;
    padding: 1rem;
  }
`;

export const HeaderHolder = styled.div`
  width: 100%;
  height: 30vh;
  background-color: #f7f7f7;
  justify-content: center;
  align-items: center;
  display: flex;

  @media only screen and (max-width: 768px) {
    flex-direction: column;
    height: auto;
    gap: 1.5rem;
    text-align: center;
  }
`;

export const PriceHeader = styled.div`
  width: 60%;
  height: 30vh;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;

  .Pricing_top {
    width: 5rem;
    height: 2.2rem;
    background-color: transparent;
    border-radius: 1rem;
    border: 0.01rem solid #b8b5b5;
    color: #7b7b7b;
    font-weight: 600;
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      background-color: #4a4dfd;
      color: #fff;
    }
  }

  h1 {
    font-size: 3rem;
    color: #020764;
    line-height: 3.5rem;
    font-family: "Poppins", sans-serif;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
    align-items: center;
    text-align: center;

    h1 {
      font-size: 2rem;
      line-height: 2.5rem;
    }

    .Pricing_top {
      width: 6rem;
      height: 2.5rem;
      font-size: 0.9rem;
    }
  }
`;

export const TextHeader = styled.div`
  width: 30%;
  display: flex;
  justify-content: flex-end;

  p {
    font-size: 1.2rem;
    width: 90%;
    display: flex;
    color: #7b7b7b;
    line-height: 2rem;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    justify-content: center;
    text-align: center;

    p {
      font-size: 1rem;
      width: 100%;
      line-height: 1.6rem;
    }
  }
`;

export const ButtonSection = styled.div`
  width: 100%;
  height: 10vh;
  display: flex;
  justify-content: center;
  align-items: center;

  .button_holder {
    display: flex;
    width: 20%;
    height: 9vh;
    border-radius: 1.5rem;
    align-items: center;
    justify-content: center;
    background-color: #ffffff;
  }

  button {
    padding: 1rem 1.7rem;
    border: none;
    border-radius: 25px;
    background: #ffffff;
    cursor: pointer;
    font-weight: 600;
  }

  .active {
    background: #3159ff;
    color: white;
    margin-right: 3rem;
  }

  @media only screen and (max-width: 768px) {
    height: auto;
    padding: 1rem;

    .button_holder {
      width: 80%;
      height: auto;
    }

    button {
      padding: 0.8rem 1.2rem;
      font-size: 0.9rem;
    }

    .active {
      margin-right: 0;
    }
  }
`;
