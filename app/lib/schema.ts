import * as yup from "yup";

export const curriculoSchema = yup.object({
  nome: yup.string().required("Nome obrigatório"),
  cargo: yup.string().required("Cargo obrigatório"),
  email: yup.string().email("Email inválido").required(),
  telefone: yup.string().required("Telefone obrigatório"),
  cpf: yup.string().required("CPF obrigatório"),
  resumo: yup.string().min(10, "Mínimo 10 caracteres").required(),

  experiencias: yup
    .array()
    .of(
      yup.object({
        empresa: yup.string().required("Empresa obrigatória"),
        cargo: yup.string().required("Cargo obrigatório"),
      })
    )
    .default([]), // 🔥 IMPORTANTE

  formacoes: yup
    .array()
    .of(
      yup.object({
        instituicao: yup.string().required(),
        curso: yup.string().required(),
      })
    )
    .default([]), // 🔥 IMPORTANTE

  habilidades: yup
  .array()
  .of(
    yup.object({
      nome: yup.string().required("Habilidade obrigatória"),
    })
  )
  .default([]), // 🔥 IMPORTANTE
});