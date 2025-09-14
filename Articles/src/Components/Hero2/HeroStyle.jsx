import styled from "styled-components";

export const HeroContainer = styled.div`
  width: 100%;
  height: 70vh;
  flex-direction: column;
  background-color: #ffffff;
  display: flex;

  @media only screen and (max-width: 768px) {
    height: auto;
    padding: 1rem;
  }
`;

export const HeroHolder = styled.div`
  width: 100%;
  height: 60vh;
  background-color: #ffffff;
  display: flex;
  gap: 2rem;
  align-items: center;
  justify-content: center;

  @media only screen and (max-width: 768px) {
    flex-direction: column;
    height: auto;
    gap: 1rem;
  }
`;

export const HeroLeft = styled.div`
  width: 70%;
  height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;

  .Left_image {
    width: 95%;
    height: 60%;
    border-radius: 1rem;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 1rem;
    }
  }

  .Left_profile {
    width: 95%;
    height: 20%;
    border-bottom: 0.01rem solid #b8b5b5;
    display: flex;
    align-items: center;

    .leftpro {
      width: 7%;
      height: 10vh;
      display: flex;
      align-items: center;
      max-height: max-content;
      border-radius: 10rem;
      cursor: pointer;

      & img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 5rem;
      }
    }
    .left_name {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      margin-left: 0.4rem;
      width: 85%;

      & h1 {
        font-size: 0.9rem;
      }
      & p {
        color: #7b7b7b;
      }
    }
    .lefttime {
      display: flex;
      width: 15%;
      gap: 1rem;
      align-items: center;

      p {
        display: flex;
        color: #7b7b7b;
        gap: 1rem;
      }
    }
  }

  .left_text {
    width: 95%;
    height: 15%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    gap: 0.5rem;

    & h1 {
      font-size: 1rem;
    }
    & p {
      color: #7b7b7b;
    }
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;

    .Left_image {
      height: 40%;
    }

    .Left_profile {
      flex-direction: row;
      height: auto;
    }

    .left_text {
      h1 {
        font-size: 0.9rem;
      }
      p {
        font-size: 0.8rem;
      }
    }
  }
`;

export const HeroRight = styled.div`
  width: 20%;
  height: 60vh;
  max-height: max-content;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;

  .imageHolder {
    width: 90%;
    height: 60%;
    border-radius: 1rem;
    background-color: white;

    & img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 1rem;
    }
  }

  .Profile {
    width: 90%;
    height: 20%;
    background-color: white;
    border-bottom: 0.01rem solid #b8b5b5;
    align-items: center;
    display: flex;

    .pro {
      width: 20%;
      height: 8vh;
      display: flex;
      align-items: center;
      max-height: max-content;
      border-radius: 10rem;
      cursor: pointer;

      & img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 10rem;
      }
    }
    .name {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      margin-left: 0.4rem;

      & h1 {
        font-size: 0.8rem;
      }
      & p {
        color: #7b7b7b;
      }
    }
    .time {
      display: flex;
      gap: 1rem;
      justify-content: center;
      align-items: center;

      & p {
        color: #7b7b7b;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin-left: 1.7rem;
      }
    }
  }
  .text {
    width: 90%;
    height: 15%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.5rem;

    & h1 {
      font-size: 1rem;
    }
    & p {
      color: #7b7b7b;
    }
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
  }
`;

export const Bottom = styled.div`
  width: 100%;
  height: 20%;
  display: flex;
  justify-content: center;
  align-items: center;

  .bottom_btn {
    padding: 0.8rem;
    border-radius: 2rem;
    border: none;
    width: 9rem;
    display: flex;
    gap: 1rem;
    justify-content: center;
    align-items: center;
    font-size: 1rem;
    cursor: pointer;
    color: #ffffffff;
    background-color: #2f59ff;

    &:hover {
      background-color: #2c80fd;
      color: #fff;
    }
  }

  @media only screen and (max-width: 768px) {
    .bottom_btn {
      width: 7rem;
      font-size: 0.9rem;
    }
  }
`;
