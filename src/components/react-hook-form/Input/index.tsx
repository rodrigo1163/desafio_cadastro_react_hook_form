import { InputHTMLAttributes } from "react";
import { useFormContext } from "react-hook-form";
import { InputText } from "./styles";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  name: string;
}
export function Input({ name, ...props }: InputProps) {
  const { register } = useFormContext();

  return (
    <>
      <InputText {...register(name)} {...props} />
    </>
  );
}
