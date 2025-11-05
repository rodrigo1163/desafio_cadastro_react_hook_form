import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ContainerForm, ContainerInput } from "./styles";
import { Input } from "../../components/react-hook-form/Input";
import { Button } from "../../components/react-hook-form/Button";
import { Errors } from "../../components/react-hook-form/Errors";

const SchemaFormStep = z
  .object({
    name: z
      .string()
      .nonempty("Campo nome é obrigatório")
      .min(6, "O campo deve ter no mínimo 6 caracteres")
      .max(80, "O campo deve ter no máxino 80 caracteres"),
    age: z.coerce.number().min(1, "O campo idade é obrigatório"),
    email: z
      .string()
      .email("Insira um email válido")
      .nonempty("O campo é obrigatório"),
    password: z.string().nonempty("O campo é obrigatório"),
    confirmPassword: z.string().nonempty("O campo é obrigatório"),
  })
  .superRefine((data, ctx) => {
    if (data.confirmPassword !== data.password) {
      ctx.addIssue({
        path: ["confirmPassword"],
        code: "custom",
        message: "As senhas precisam ser iguais",
      });
    }
  });

type FormSchema = z.infer<typeof SchemaFormStep>;

export function FormStep() {
  const [step, setStep] = useState(0);

  const methods = useForm<FormSchema>({
    resolver: zodResolver(SchemaFormStep),
  });

  const { trigger, handleSubmit, reset } = methods;

  const nextStep = async () => {
    const isValid = await trigger(["name", "age"]);
    if (!isValid) return;
    setStep(step + 1);
  };
  const backStep = () => {
    setStep(step - 1);
  };

  const backStart = () => {
    setStep(0);
  };

  const formSumit = (data: FormSchema) => {
    console.log(data);
    reset();
    backStart();
  };

  return (
    <ContainerForm>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(formSumit)}>
          <h1>Step - {step}</h1>
          {step === 0 && (
            <>
              <ContainerInput>
                <label htmlFor="name">Nome</label>
                <Input type="text" name="name" />
                <Errors name="name" />
              </ContainerInput>
              <ContainerInput>
                <label htmlFor="age">Idade</label>
                <Input type="number" name="age" />
                <Errors name="age" />
              </ContainerInput>
              <Button type="button" onClick={nextStep}>
                Next
              </Button>
            </>
          )}
          {step === 1 && (
            <>
              <ContainerInput>
                <label htmlFor="email">Email</label>
                <Input type="email" name="email" />
                <Errors name="email" />
              </ContainerInput>
              <ContainerInput>
                <label htmlFor="password">Senha</label>
                <Input type="password" name="password" />
                <Errors name="password" />
              </ContainerInput>
              <ContainerInput>
                <label htmlFor="confirmPassword">Confirme sua senha</label>
                <Input type="password" name="confirmPassword" />
                <Errors name="confirmPassword" />
              </ContainerInput>
              <div className="buttonBackStep">
                <Button type="submit">Submit</Button>
                <Button type="button" onClick={backStep}>
                  Back
                </Button>
              </div>
            </>
          )}
        </form>
      </FormProvider>
    </ContainerForm>
  );
}
