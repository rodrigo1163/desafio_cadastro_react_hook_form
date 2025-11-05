import { ButtonHTMLAttributes } from "react";
import { StyledButton } from "./styles";

export function Button({ ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <StyledButton {...props} />;
}
