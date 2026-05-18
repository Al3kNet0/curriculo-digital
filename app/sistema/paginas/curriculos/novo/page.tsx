"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { curriculoSchema } from "@/app/lib/schema";
import { addCurriculo } from "@/app/lib/storage";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type FormData = {
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
  cpf: string;
  resumo: string;
  experiencias: { empresa: string; cargo: string }[];
  formacoes: { instituicao: string; curso: string }[];
  habilidades: string[]; // 🔥 CORRIGIDO AQUI
};

export default function NovoCurriculo() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(curriculoSchema),
    defaultValues: {
      experiencias: [{ empresa: "", cargo: "" }],
      formacoes: [{ instituicao: "", curso: "" }],
      habilidades: [""], // 🔥 CORRIGIDO
    },
  });

  const { fields: expFields, append: addExp, remove: removeExp } =
    useFieldArray({ control, name: "experiencias" });

  const { fields: formFields, append: addForm, remove: removeForm } =
    useFieldArray({ control, name: "formacoes" });

  const { fields: habFields, append: addHab, remove: removeHab } =
    useFieldArray({ control, name: "habilidades" });

  function onSubmit(data: FormData) {
    const novo = {
      id: crypto.randomUUID(),
      nome: data.nome,
      cargo: data.cargo,
      email: data.email,
      telefone: data.telefone,
      cpf: data.cpf,
      resumo: data.resumo,
      experiencias: data.experiencias ?? [],
      formacoes: data.formacoes ?? [],
      habilidades: (data.habilidades ?? []).filter((h) => h.trim() !== ""), // 🔥 CORRIGIDO
    };

    addCurriculo(novo);

    toast.success("Currículo criado com sucesso!");

    reset();

    router.push("/sistema/paginas/curriculos");
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-3xl mx-auto py-10 space-y-6"
    >
      <h1 className="text-2xl font-bold">Novo Currículo</h1>

      <input {...register("nome")} placeholder="Nome" className="input" />
      <input {...register("cargo")} placeholder="Cargo" className="input" />
      <input {...register("email")} placeholder="Email" className="input" />
      <input {...register("telefone")} placeholder="Telefone" className="input" />
      <input {...register("cpf")} placeholder="CPF" className="input" />
      <textarea {...register("resumo")} placeholder="Resumo" className="input" />

      {/* EXPERIÊNCIAS */}
      <div>
        <h2 className="font-semibold">Experiências</h2>

        {expFields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <input
              {...register(`experiencias.${index}.empresa`)}
              placeholder="Empresa"
              className="input"
            />
            <input
              {...register(`experiencias.${index}.cargo`)}
              placeholder="Cargo"
              className="input"
            />
            <button type="button" onClick={() => removeExp(index)}>
              ❌
            </button>
          </div>
        ))}

        <button type="button" onClick={() => addExp({ empresa: "", cargo: "" })}>
          + Adicionar experiência
        </button>
      </div>

      {/* FORMAÇÕES */}
      <div>
        <h2 className="font-semibold">Formações</h2>

        {formFields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <input
              {...register(`formacoes.${index}.instituicao`)}
              placeholder="Instituição"
              className="input"
            />
            <input
              {...register(`formacoes.${index}.curso`)}
              placeholder="Curso"
              className="input"
            />
            <button type="button" onClick={() => removeForm(index)}>
              ❌
            </button>
          </div>
        ))}

        <button type="button" onClick={() => addForm({ instituicao: "", curso: "" })}>
          + Adicionar formação
        </button>
      </div>

      {/* HABILIDADES (CORRIGIDO) */}
      <div>
        <h2 className="font-semibold">Habilidades</h2>

        {habFields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <input
              {...register(`habilidades.${index}`)} // 🔥 CORRIGIDO
              placeholder="Habilidade"
              className="input"
            />
            <button type="button" onClick={() => removeHab(index)}>
              ❌
            </button>
          </div>
        ))}

        <button type="button" onClick={() => addHab({ nome: "" })}>
          + Adicionar habilidade
        </button>
      </div>

      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded"
      >
        Salvar Currículo
      </button>
    </form>
  );
}