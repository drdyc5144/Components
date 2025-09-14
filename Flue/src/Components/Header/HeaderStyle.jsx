import styled from "styled-components";

export const Header_Container = styled.div`
  width: 100%;
  height: 15vh;
  display: flex;
  justify-content: center;
  align-items: center;
  border-bottom: 1px solid #b8b5b5;
  background-color: #f7f7f7;

  @media only screen and (max-width: 768px) {
    flex-direction: column;
    height: auto;
    padding: 1rem;
  }
`;

export const LogoHolder = styled.div`
  width: 20%;
  height: 12vh;
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1rem;

  & img {
    cursor: pointer;
    width: 3rem;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    justify-content: center;
    height: auto;
    margin-bottom: 0.5rem;
  }
`;

export const HeaderList = styled.div`
  width: 55%;
  height: 15vh;
  display: flex;
  gap: 2.5rem;
  align-items: center;

  .home {
    padding: 0.7rem;
    border-radius: 1.6rem;
    border: none;
    width: 7rem;
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    align-items: center;
    font-size: 1rem;
    cursor: pointer;
    color: #ffffffff;
    background-color: #2f59ff;
  }

  ul {
    list-style: none;
    display: flex;
    gap: 3rem;
    cursor: pointer;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    justify-content: center;
    height: auto;
    margin: 1rem 0;

    ul {
      flex-direction: column;
      gap: 1rem;
      align-items: center;
    }

    .home {
      width: 100%;
      max-width: 10rem;
    }
  }
`;

export const HeaderButton = styled.div`
  width: 15%;
  height: 15vh;
  display: flex;
  justify-content: center;
  align-items: center;

  .Header_btn {
    padding: 1rem;
    border-radius: 2rem;
    border: none;
    width: 11rem;
    display: flex;
    gap: 1rem;
    font-size: 1.1rem;
    cursor: pointer;
    justify-content: center;
    align-items: center;
    color: #ffffffff;
    background-color: #2f59ff;
  }

  @media only screen and (max-width: 768px) {
    width: 100%;
    height: auto;
    margin-top: 0.5rem;

    .Header_btn {
      width: 100%;
      max-width: 12rem;
      font-size: 1rem;
    }
  }
`;
