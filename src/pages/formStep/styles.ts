import { styled } from "styled-components";

export const ContainerForm = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  justify-content: center;
  align-items: center;

  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    background-color: var(--white);
    padding: 0.6rem 2rem;
    border-radius: 10px;
    border: 1px solid var(--border);
  }

  button,
  input {
    /* height: 2em;
    width: 100%;
    border-radius: 0.5rem;
    border: 1px solid var(--border); */
  }
  button {
    cursor: pointer;
  }

  .buttonBackStep {
    display: flex;
    gap: 0.5rem;
  }
`;

export const Button = styled.button`
  background-color: var(--primary);
  color: var(--white);
  border: none;
  height: 2em;
  width: 100%;

  &[type="submit"] {
    background-color: var(--secondary);
  }
`;

export const ContainerInput = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  transition: all 0.2s;

  input {
    padding: 0 0.5rem;
  }
`;

export const Errors = styled.span``;
