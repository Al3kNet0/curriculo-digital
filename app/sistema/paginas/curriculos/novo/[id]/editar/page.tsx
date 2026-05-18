"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { curriculoSchema } from "@/app/lib/schema";
import { getCurriculos, updateCurriculo } from "@/app/lib/storage";
import { toast } from "sonner";

type FormData = {
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
  cpf: string;
  resumo: string;
  experiencias: { empresa: string; cargo: string }[];
  formacoes: { instituicao: string; curso: string }[];
  habilidades: { nome: string }[];
};

export default function EditarCurriculo() {
  const router = useRouter();
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    control,
  } = useForm<FormData>({
    resolver: yupResolver(curriculoSchema),
    defaultValues: {
      experiencias: [],
      formacoes: [],
      habilidades: [],
    },
  });

  const { fields: expFields, append: addExp, remove: removeExp } =
    useFieldArray({ control, name: "experiencias" });

  const { fields: formFields, append: addForm, remove: removeForm } =
    useFieldArray({ control, name: "formacoes" });

  const { fields: habFields, append: addHab, remove: removeHab } =
    useFieldArray({ control, name: "habilidades" });

  // 🔥 CARREGAR DADOS CORRETAMENTE
  useEffect(() => {
    const data = getCurriculos();
    const curriculo = data.find((c) => c.id === id);

    if (curriculo) {
      reset({
        ...curriculo,
        experiencias: curriculo.experiencias ?? [],
        formacoes: curriculo.formacoes ?? [],
        habilidades: curriculo.habilidades ?? [],
      });
    }
  }, [id, reset]);

  // 🔥 UPDATE REAL
  function onSubmit(data: FormData) {
  console.log("SUBMIT FUNCIONOU", data);

  updateCurriculo({
    ...data,
    id: id as string,
  });

  toast.success("Currículo atualizado com sucesso!");

  router.push("/sistema/paginas/curriculos");
}

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-3xl mx-auto py-10 space-y-6"
    >
      <h1 className="text-2xl font-bold">Editar Currículo</h1>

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
              className="input"
              placeholder="Empresa"
            />
            <input
              {...register(`experiencias.${index}.cargo`)}
              className="input"
              placeholder="Cargo"
            />
            <button type="button" onClick={() => removeExp(index)}>❌</button>
          </div>
        ))}

        <button type="button" onClick={() => addExp({ empresa: "", cargo: "" })}>
          + Adicionar
        </button>
      </div>

      {/* FORMAÇÕES */}
      <div>
        <h2 className="font-semibold">Formações</h2>

        {formFields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <input
              {...register(`formacoes.${index}.instituicao`)}
              className="input"
              placeholder="Instituição"
            />
            <input
              {...register(`formacoes.${index}.curso`)}
              className="input"
              placeholder="Curso"
            />
            <button type="button" onClick={() => removeForm(index)}>❌</button>
          </div>
        ))}

        <button type="button" onClick={() => addForm({ instituicao: "", curso: "" })}>
          + Adicionar
        </button>
      </div>

      {/* HABILIDADES */}
      <div>
        <h2 className="font-semibold">Habilidades</h2>

        {habFields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <input
              {...register(`habilidades.${index}.nome`)}
              className="input"
              placeholder="Habilidade"
            />
            <button type="button" onClick={() => removeHab(index)}>❌</button>
          </div>
        ))}

        <button type="button" onClick={() => addHab({ nome: "" })}>
          + Adicionar
        </button>
      </div>

      <button
  type="submit"
  className="bg-black text-white px-4 py-2 rounded"
>
  Salvar alterações
</button>
    </form>
  );
}