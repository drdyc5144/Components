import styled from "styled-components";

export const Hero_Container = styled.div`
  width: 100%;
  height: 50vh;
  display: flex;
  background-color: #f7f7f7;
  justify-content: center;

  @media only screen and (max-width: 768px) {
    flex-direction: column;
    height: auto;
    padding: 1rem;
  }
`;

export const Hero_Left = styled.div`
  width: 45%;
  height: 50vh;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;

  .Btn_top {
    width: 5rem;
    height: 2.5rem;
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
    font-size: 2.7rem;
    font-family: sans-serif;
  }

  .Button_holder {
    width: 55%;
    height: 7vh;
    justify-content: center;
    display: flex;
    border-radius: 1rem;
    border: 0.01rem solid #b8b5b5;
    align-items: center;

    input {
      border: none;
      width: 60%;
      outline: none;
      margin-left: 1rem;
      margin-right: 1rem;
      background-color: transparent;
    }
    .input_btn {
      height: 2.2rem;
      padding: 1rem;
      border-radius: 1rem;
      color: #fff;
      background-color: #2f59ff;
      border: none;
      justify-content: center;
      display: flex;
      font-size: 0.8rem;
      font-weight: 600;
      align-items: center;
      cursor: pointer;
    }
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
    align-items: center;
    text-align: center;

    h1 {
      font-size: 1.8rem;
    }

    .Button_holder {
      width: 90%;
      height: auto;
      padding: 0.5rem;

      input {
        width: 70%;
      }

      .input_btn {
        font-size: 0.75rem;
        padding: 0.5rem 1rem;
      }
    }
  }
`;

export const Hero_Right = styled.div`
  width: 40%;
  height: 50vh;
  display: flex;
  justify-content: center;
  align-items: center;

  .image_holder {
    width: 90%;
    height: 45vh;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 1rem;
    }
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
    margin-top: 1.5rem;

    .image_holder {
      width: 100%;
      height: auto;

      img {
        height: auto;
      }
    }
  }
`;
