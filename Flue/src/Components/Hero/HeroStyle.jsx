import styled from "styled-components";

export const HeroHolder = styled.div`
  width: 100%;
  height: 85vh;
  background-color: #f7f7f7;
  display: flex;
  justify-content: center;
  align-items: center;

  @media only screen and (max-width: 768px) {
    flex-direction: column;
    height: auto;
    padding: 2rem 1rem;
    gap: 2rem;
  }
`;

export const LeftHero = styled.div`
  width: 45%;
  height: 75vh;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .Btn {
    width: 9rem;
    height: 2.8rem;
    font-size: 0.9rem;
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
    width: 70%;
    line-height: 4.5rem;
    font-family: "Poppins", sans-serif;
  }

  p {
    font-size: 1.1rem;
    width: 80%;
    color: #7b7b7b;
    line-height: 2rem;
  }

  .down_btn {
    padding: 1rem;
    border-radius: 2rem;
    border: none;
    width: 12rem;
    display: flex;
    gap: 1rem;
    justify-content: center;
    align-items: center;
    margin-top: 1rem;
    font-size: 1.2rem;
    cursor: pointer;
    color: #ffffffff;
    background-color: #2f59ff;

    &:hover {
      background-color: #2c80fd;
    }
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
    align-items: center;
    text-align: center;

    h1 {
      font-size: 2rem;
      width: 100%;
      line-height: 2.8rem;
    }

    p {
      font-size: 1rem;
      width: 100%;
      line-height: 1.6rem;
    }

    .down_btn {
      width: 100%;
      max-width: 14rem;
      font-size: 1rem;
    }
  }
`;

export const RightHero = styled.div`
  width: 45%;
  height: 75vh;
  display: flex;
  justify-content: center;
  align-items: center;

  .holdimage {
    width: 80%;
    height: 80%;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 2rem;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;

    .holdimage {
      width: 100%;
      height: auto;
    }

    img {
      border-radius: 1rem;
    }
  }
`;
