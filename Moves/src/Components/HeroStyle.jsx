import styled from "styled-components";

export const HeroWrapper = styled.div`
  width: 100%;
  height: 100vh;
  background-color: #e3ecf3;
  justify-content: center;
  align-items: center;
  display: flex;

  @media only screen and (max-width: 768px) {
    flex-direction: column;
    height: auto;
    padding: 2rem 1rem;
    gap: 2rem;
  }
`;

export const LeftSection = styled.div`
  width: 45%;
  height: 90vh;
  display: flex;

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
    justify-content: center;
  }
`;

export const ImageHolder = styled.div`
  width: 75%;
  height: 60vh;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 2rem;
  }

  .inner_image {
    width: 40%;
    height: 40%;
    position: absolute;
    z-index: 2;
    top: 10%;
    margin-top: 5rem;
    margin-left: 80%;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 5rem;
      background-color: white;
    }
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;

    img {
      border-radius: 1rem;
    }

    .inner_image {
      width: 30%;
      height: 30%;
      margin-left: 65%;
      margin-top: 2rem;
    }
  }
`;

export const RightSection = styled.div`
  width: 45%;
  height: 90vh;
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
    letter-spacing: 0.2rem;
    font-family: "Poppins", sans-serif;
  }

  p {
    font-size: 1.2rem;
    width: 80%;
    color: #7b7b7b;
    line-height: 2rem;
  }

  .bottombtn {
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
      line-height: 2.8rem;
      letter-spacing: 0.1rem;
    }

    p {
      font-size: 1rem;
      width: 100%;
      line-height: 1.6rem;
    }

    .bottombtn {
      width: 100%;
      max-width: 14rem;
      font-size: 1rem;
    }
  }
`;
