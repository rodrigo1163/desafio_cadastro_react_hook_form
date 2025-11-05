import styled from "styled-components";

export const ContainerForm = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 2em;
`;

export const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  background-color: var(--white);
  padding: 0.6rem 2rem;
  border-radius: 10px;
  border: 1px solid var(--border);
`;

export const ContainerInput = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  textarea {
    border: 1px solid var(--border);
    resize: none;
    height: 5rem;
  }

  .error {
    color: red;
  }

  .nonempty::after {
    content: "*";
    color: red;
    margin-left: 5px;
  }
`;

export const InputText = styled.input`
  border: 1px solid var(--border);
  height: 2em;
  padding: 0 1em;
  border-radius: 4px;
`;

export const ContainerInputCheckbox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const ButtonSubmit = styled.button`
  background-color: var(--primary);
  color: var(--white);
  border-radius: 4px;
  border: none;
  height: 2em;
  cursor: pointer;
`;
