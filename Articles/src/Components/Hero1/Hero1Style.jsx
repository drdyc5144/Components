import styled from "styled-components";

export const HeroArticle = styled.div`
  width: 100%;
  height: 30vh;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;

  @media only screen and (max-width: 768px) {
    height: auto;
    padding: 2rem 1rem;
  }
`;

export const ArticleHolder = styled.div`
  width: 80%;
  height: 25vh;
  align-items: center;
  flex-direction: column;
  gap: 1rem;
  text-align: center;

  .Btn {
    width: 6.5rem;
    height: 2.2rem;
    font-size: 0.8rem;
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
      border: none;
    }
  }

  h1 {
    font-size: 2.7rem;
    color: #020764;
    line-height: 4rem;
    font-family: "Poppins", sans-serif;
  }

  p {
    font-size: 0.9rem;
    width: 80%;
    color: #7b7b7b;
    line-height: 1rem;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;

    h1 {
      font-size: 1.8rem;
      line-height: 2.5rem;
    }

    p {
      font-size: 0.85rem;
      width: 100%;
      line-height: 1.4rem;
    }

    .Btn {
      width: 6rem;
      height: 2rem;
      font-size: 0.75rem;
    }
  }
`;

export const NextSection = styled.div`
  width: 10%;
  height: 25vh;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .Arrow {
    background-color: transparent;
    color: black;
    height: 3rem;
    width: 3rem;
    display: flex;
    font-size: 1.5rem;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    border-radius: 2rem;
    border: 0.01rem solid #b8b5b5;
  }

  .Forward {
    background-color: #2f59ff;
    color: white;
    height: 3rem;
    width: 3rem;
    display: flex;
    font-size: 1.5rem;
    justify-content: center;
    align-items: center;
    border-radius: 2rem;
    border: none;
    cursor: pointer;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    justify-content: center;
    gap: 1.5rem;
    height: auto;
    margin-top: 1rem;
  }
`;
