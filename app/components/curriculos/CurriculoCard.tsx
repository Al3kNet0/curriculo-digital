"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { curriculoSchema } from "@/app/lib/schema";
import { getCurriculos, updateCurriculo } from "@/app/lib/storage";
import { toast } from "sonner";

export default function EditarCurriculo() {
  const router = useRouter();
  const { id } = useParams();

  type CurriculoForm = {
    nome: string;
    cargo: string;
    email: string;
    telefone: string;
    cpf: string;
    resumo: string;
    experiencias?: { cargo: string; empresa: string }[];
    formacoes?: { instituicao: string; curso: string }[];
    habilidades?: (string | undefined)[];
  };

  const {
    register,
    handleSubmit,
    reset,
  } = useForm({
    resolver: yupResolver(curriculoSchema),
  }) as ReturnType<typeof useForm<CurriculoForm>>;

  useEffect(() => {
    const data = getCurriculos();
    const curriculo = data.find((c) => c.id === id);

    if (curriculo) {
      reset(curriculo);
    }
  }, [id, reset]);

  const onSubmit: SubmitHandler<CurriculoForm> = (data) => {
    updateCurriculo({
      ...data,
      id: id as string,
      experiencias: data.experiencias || [],
      formacoes: data.formacoes || [],
      habilidades: (data.habilidades || []).filter((h): h is string => !!h),
    });

    toast.success("Currículo atualizado!");
    router.push("/sistema/paginas/curriculos");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl mx-auto py-10 space-y-4">

      <input {...register("nome")} className="border p-2 w-full" placeholder="Nome" />
      <input {...register("cargo")} className="border p-2 w-full" placeholder="Cargo" />
      <input {...register("email")} className="border p-2 w-full" placeholder="Email" />
      <input {...register("telefone")} className="border p-2 w-full" placeholder="Telefone" />
      <input {...register("cpf")} className="border p-2 w-full" placeholder="CPF" />
      <textarea {...register("resumo")} className="border p-2 w-full" placeholder="Resumo" />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Atualizar
      </button>
    </form>
  );
}