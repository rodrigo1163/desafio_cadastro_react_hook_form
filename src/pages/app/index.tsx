import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { isMatch } from "date-fns/isMatch";
import {
  ContainerForm,
  ContainerInput,
  Form,
  ContainerInputCheckbox,
  InputText,
  ButtonSubmit,
} from "./styles";

const formCadastroUserSchema = z
  .object({
    name: z
      .string()
      .nonempty("O nome é obrigatório")
      .min(3, "O nome deve ter no mínimo 3 palavras"),
    email: z
      .string()
      .nonempty("O email é obrigatório")
      .email("Insira um email válido"),
    password: z
      .string()
      .nonempty("A Senha é obrigatória")
      .min(6, "A senha ter no mínimo 6 caracteres"),
    confirm_password: z.string(),
    date_birth: z
      .string()
      .nonempty("A data de nascimento é obrigatória")
      .refine((date) => isMatch(date, "yyyy-MM-dd"), {
        message: "Data inválida",
      }),
    phone: z
      .string()
      .nonempty("O número de telefone é obrigatório")
      .min(15, "número inválido"),
    website: z.string().url("url inválida").optional(),
    pdf: z
      .instanceof(FileList)
      .refine((file) => file.length !== 0, "O pdf é obrigatório")
      .refine(
        (file) => file[0]?.type === "application/pdf",
        "O arquivo precisa ser PDF"
      )
      .refine((file) => file[0]?.size <= 5 * 1024 * 1024, "Máximo 5MB"),
    experience: z.string().nonempty("Selecione uma opção"),
    level_experience: z.coerce.number().min(1, "Nivel obrigatório"),
    gender: z.enum(["masculino", "feminino", "outro"], {
      message: "Selecione uma opção",
    }),
    position_interest: z.array(z.string()).min(1, "Selecione um valor"),
    expertise: z.string().nonempty("Selecione o cargo de atuação"),
    preference_time_interview: z
      .string()
      .nonempty("Selecione o horário")
      .refine((time) => isMatch(time, "HH:mm"), {
        message: "Horário inválido",
      }),
    travel_availability: z.enum(["true", "false"], {
      message: "Campo obrigatório",
    }),
    favorite_color: z.string().optional(), // verificar depois
    observations: z
      .string()
      .max(300, "Insirá no máximo 300 caracteres")
      .optional(),
  })
  .superRefine((value, ctx) => {
    if (value.confirm_password !== value.password) {
      ctx.addIssue({
        path: ["confirm_password"],
        message: "Precisa ser igual a senha",
        code: "custom",
      });
    }
  });

type FormSchema = z.infer<typeof formCadastroUserSchema>;

const normalizePhoneNumber = (value: string | undefined) => {
  if (!value) return "";

  return value
    .replace(/[\D]/g, "")
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2")
    .replace(/(-\d{4})(\d+?)/, "$1");
};

export function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormSchema>({
    resolver: zodResolver(formCadastroUserSchema),
    defaultValues: {
      position_interest: [],
    },
  });

  async function SendForm(data: FormSchema) {
    console.log(data);
  }

  //2025-04-22
  //09:10

  return (
    <ContainerForm>
      <Form onSubmit={handleSubmit(SendForm)}>
        <ContainerInput>
          <label htmlFor="name" className="nonempty">
            Nome
          </label>
          <InputText
            type="text"
            placeholder="digite seu nome"
            id="name"
            {...register("name")}
          />
          {errors.name && <span className="error">{errors.name.message}</span>}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="email" className="nonempty">
            Email
          </label>
          <InputText
            type="email"
            placeholder="digite seu Email"
            id="email"
            {...register("email")}
          />
          {errors.email && (
            <span className="error">{errors.email.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="password" className="nonempty">
            Senha
          </label>
          <InputText
            type="password"
            placeholder="digite sua senha"
            id="password"
            {...register("password")}
          />
          {errors.password && (
            <span className="error">{errors.password.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="confirm_password" className="nonempty">
            Repita sua senha
          </label>
          <InputText
            type="password"
            placeholder="digite seu nome"
            id="confirm_password"
            {...register("confirm_password")}
          />
          {errors.confirm_password && (
            <span className="error">{errors.confirm_password.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="date_birth" className="nonempty">
            Data de nascimento
          </label>
          <InputText type="date" id="date_birth" {...register("date_birth")} />
          {errors.date_birth && (
            <span className="error">{errors.date_birth.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="phone" className="nonempty">
            Telefone
          </label>
          <InputText
            type="text"
            placeholder="digite seu Telefone"
            id="phone"
            {...register("phone", {
              onChange: (e) => {
                const { value } = e.target;
                e.target.value = normalizePhoneNumber(value);
              },
            })}
          />

          {errors.phone && (
            <span className="error">{errors.phone.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="website">Coloque seu porfolio</label>
          <InputText
            type="url"
            placeholder="digite seu site"
            id="website"
            {...register("website")}
          />
          {errors.website && (
            <span className="error">{errors.website.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="pdf" className="nonempty">
            Coloque seu curriculo em formado pdf
          </label>
          <input
            type="file"
            placeholder="coloque seu curriculo"
            id="pdf"
            {...register("pdf")}
          />
          {errors.pdf && <span className="error">{errors.pdf.message}</span>}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="experience" className="nonempty">
            Coloque seu curriculo em formado pdf
          </label>
          <textarea id="experience" {...register("experience")}></textarea>
          {errors.experience && (
            <span className="error">{errors.experience.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="level_experience" className="nonempty">
            Coloque seu nivel de experiência
          </label>
          <input
            type="range"
            id="level_experience"
            {...register("level_experience")}
          />
          {errors.level_experience && (
            <span className="error">{errors.level_experience.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="gender" className="nonempty">
            Genêro
          </label>
          <div>
            <label htmlFor="masculino">Masculino</label>
            <input
              type="radio"
              id="masculino"
              value="masculino"
              {...register("gender")}
            />
          </div>
          <div>
            <label htmlFor="feminino">Feminino</label>
            <input
              type="radio"
              id="feminino"
              value="feminino"
              {...register("gender")}
            />
          </div>
          <div>
            <label htmlFor="outros">Outros</label>
            <input
              type="radio"
              id="outros"
              value="outros"
              {...register("gender")}
            />
          </div>
          {errors.gender && (
            <span className="error">{errors.gender.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="position_interest" className="nonempty">
            Cargo de interesse
          </label>
          <ContainerInputCheckbox>
            <label htmlFor="ti">Tecnologia da informação</label>
            <input
              type="checkbox"
              id="ti"
              value="ti"
              {...register("position_interest")}
            />
          </ContainerInputCheckbox>

          <ContainerInputCheckbox>
            <label htmlFor="rh">Recursos humanos</label>
            <input
              type="checkbox"
              id="rh"
              value="rh"
              {...register("position_interest")}
            />
          </ContainerInputCheckbox>
          <ContainerInputCheckbox>
            <label htmlFor="marketing">Marketing</label>
            <input
              type="checkbox"
              id="marketing"
              value="marketing"
              {...register("position_interest")}
            />
          </ContainerInputCheckbox>
          <ContainerInputCheckbox>
            <label htmlFor="other">Outros</label>
            <input
              type="checkbox"
              id="other"
              value="other"
              {...register("position_interest")}
            />
          </ContainerInputCheckbox>
          {errors.position_interest && (
            <span className="error">{errors.position_interest.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="expertise" className="nonempty">
            Área de atuação
          </label>
          <select id="expertise" {...register("expertise")}>
            <option value="">Selecione uma área</option>
            <option value="tecnologia">Tecnologia</option>
            <option value="marketing">Marketing</option>
            <option value="financas">Finan as</option>
            <option value="juridico">Jur dico</option>
            <option value="comercial">Comercial</option>
          </select>
          {errors.expertise && (
            <span className="error">{errors.expertise.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="preference_time_interview" className="nonempty">
            Horário de preferência para entrevista
          </label>
          <InputText
            type="time"
            id="preference_time_interview"
            {...register("preference_time_interview")}
          />
          {errors.preference_time_interview && (
            <span className="error">
              {errors.preference_time_interview.message}
            </span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="travel_availability">
            Disponibilidade para viagem
          </label>
          <div>
            <label htmlFor="travel_availability_yes">Sim</label>
            <input
              type="radio"
              id="travel_availability_yes"
              value={"true"}
              {...register("travel_availability")}
            />
          </div>
          <div>
            <label htmlFor="travel_availability_no">Não</label>
            <input
              type="radio"
              id="travel_availability_no"
              value={"false"}
              {...register("travel_availability")}
            />
          </div>
          {errors.travel_availability && (
            <span className="error">{errors.travel_availability.message}</span>
          )}
        </ContainerInput>
        <ContainerInput>
          <label htmlFor="favorite_color">
            Cor favorita (para tema do app)
          </label>
          <input type="color" {...register("favorite_color")} />
          {errors.favorite_color && (
            <span className="error">{errors.favorite_color.message}</span>
          )}
        </ContainerInput>

        <ContainerInput>
          <label htmlFor="observations">Observações</label>
          <textarea id="observations" {...register("observations")}></textarea>
          {errors.observations && (
            <span className="error">{errors.observations.message}</span>
          )}
        </ContainerInput>
        <ButtonSubmit type="submit">Enviar</ButtonSubmit>
      </Form>
    </ContainerForm>
  );
}
