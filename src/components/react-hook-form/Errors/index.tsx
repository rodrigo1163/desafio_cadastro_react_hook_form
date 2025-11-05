import { useFormContext } from "react-hook-form";
import { ComponentProps } from "react";
import { StyledErrors } from "./styles";

interface ErrorsProps extends ComponentProps<typeof StyledErrors> {
  name: string;
}

export function Errors({ name, ...props }: ErrorsProps) {
  const {
    formState: { errors },
  } = useFormContext();

  return (
    <>
      {errors[name] && (
        <StyledErrors {...props}>
          {errors[name].message?.toString()}
        </StyledErrors>
      )}
    </>
  );
}
