import styled from "styled-components";

export const StyledButton = styled.button`
  height: 2em;
  width: 100%;
  border-radius: 0.5rem;
  border: 1px solid var(--border);
  color: var(--white);

  &[type="button"] {
    background-color: var(--primary);
  }
  &[type="submit"] {
    background-color: var(--secondary);
  }
`;
