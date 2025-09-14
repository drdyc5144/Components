import styled from "styled-components";

export const HeroContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  @media only screen and (max-width: 768px) {
    flex-direction: column;
    height: auto;
    padding: 2rem 1rem;
  }
`;

export const HeroLeft = styled.div`
  width: 45%;
  height: 85vh;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .Btn {
    width: 9rem;
    height: 2.8rem;
    font-size: 1rem;
    border: 0.01rem solid #b8b5b5;
    background-color: transparent;
    color: #7b7b7b;
    border-radius: 2rem;
    font-family: sans-serif;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;

    &:hover {
      background-color: #2c80fd;
      color: #fff;
    }
  }

  h1 {
    font-size: 3.5rem;
    color: #020764;
    line-height: 4.5rem;
    font-family: "Poppins", sans-serif;
  }

  p {
    font-size: 1.4rem;
    width: 80%;
    color: #7b7b7b;
    line-height: 2rem;
  }

  .bottom_btn {
    padding: 1rem;
    border-radius: 2rem;
    border: none;
    width: 12rem;
    display: flex;
    gap: 1rem;
    justify-content: center;
    align-items: center;
    margin-top: 1.5rem;
    font-size: 1.2rem;
    cursor: pointer;
    color: #ffffffff;
    background-color: #2f59ff;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
    align-items: center;
    text-align: center;

    h1 {
      font-size: 2rem;
      line-height: 2.6rem;
    }

    p {
      font-size: 1rem;
      width: 95%;
    }

    .bottom_btn {
      font-size: 1rem;
      width: 10rem;
    }
  }
`;

export const HeroRight = styled.div`
  width: 45%;
  height: 85vh;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .text_icon {
    background-color: transparent;
    width: 1.8rem;
    height: 1.8rem;
    border: 0.01rem solid #b8b5b5;
    border-radius: 1rem;
    font-size: 1rem;
    align-items: center;
    justify-content: center;
    display: flex;
    cursor: pointer;
  }

  h1 {
    font-size: 1.5rem;
    display: flex;
    gap: 1rem;
  }

  p {
    font-size: 1.2rem;
    color: #7b7b7b;
    line-height: 1.8rem;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
    margin-top: 2rem;

    h1 {
      font-size: 1.2rem;
      justify-content: center;
    }

    p {
      font-size: 1rem;
      text-align: center;
    }
  }
`;
