import styled from "styled-components";

export const PriceContainer = styled.section`
  width: 100%;
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  background: #f8fafd;

  @media only screen and (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

export const PriceCards = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: wrap;

  @media only screen and (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }
`;

export const Card = styled.div`
  width: 20rem;
  background: #fff;
  border-radius: 1rem;
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
  transition: all 0.3s ease;

  &.active {
    background: #0d6efd;
    color: #fff;
  }

  h4 {
    font-size: 1.125rem;
    margin-bottom: 0.5rem;
  }

  h2 {
    font-size: 2rem;
    margin-bottom: 1rem;

    span {
      font-size: 1rem;
      font-weight: 400;
    }
  }

  p {
    font-size: 0.95rem;
    margin-bottom: 1.25rem;
    color: inherit;
  }

  ul {
    list-style: none;
    margin: 0 0 1.25rem;
    padding: 0;

    li {
      margin-bottom: 0.625rem;
      font-size: 0.95rem;
    }
  }

  @media only screen and (max-width: 768px) {
    width: 90%;
    align-items: center;
    text-align: center;

    h2 {
      font-size: 1.6rem;
    }

    h4 {
      font-size: 1rem;
    }

    p,
    ul li {
      font-size: 0.9rem;
    }
  }
`;

export const CardBtn = styled.button`
  padding: 0.75rem;
  width: 100%;
  border: none;
  border-radius: 1rem;
  background: black;
  color: white;
  font-weight: 600;
  cursor: pointer;

  .active & {
    background: white;
    color: #0b0e13;
  }

  @media only screen and (max-width: 768px) {
    padding: 0.65rem;
    font-size: 0.9rem;
  }
`;
