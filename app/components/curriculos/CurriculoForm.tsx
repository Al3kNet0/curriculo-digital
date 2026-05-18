"use client";

import React from "react";
import { useForm, FormProvider, type Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "sonner";

// Componentes internos do seu diretório
import ExperienciaFields from "./ExperienciaFields";
import FormacaoFields from "./FormacaoFields";
import HabilidadesInput from "./HabilidadesInput";
import UploadFake from "./UploadFake";

// Componentes do Shadcn/ui (Ajuste os caminhos conforme seu projeto)
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";

// Definição do Schema de Validação com Yup
const schema = yup.object({
  experiencias: yup.array().of(
    yup.object({
      empresa: yup.string().required("Empresa é obrigatória"),
      cargo: yup.string().required("Cargo é obrigatório"),
    })
  ),
  formacoes: yup.array().of(
    yup.object({
      instituicao: yup.string().required("Instituição é obrigatória"),
      curso: yup.string().required("Curso é obrigatório"),
    })
  ),
  habilidades: yup.array().of(yup.string()).min(1, "Adicione pelo menos uma habilidade"),
  avatarUrl: yup.string().optional(),
}).required();

type CurriculoFormData = yup.InferType<typeof schema>;

export default function CurriculoForm() {
  const methods = useForm<CurriculoFormData>({
    resolver: yupResolver(schema) as Resolver<CurriculoFormData>,
    defaultValues: {
      experiencias: [{ empresa: "", cargo: "" }],
      formacoes: [{ instituicao: "", curso: "" }],
      habilidades: [],
      avatarUrl: "",
    },
  });

  const onSubmit = (data: CurriculoFormData) => {
    console.log("Dados do Currículo:", data);
    toast.success("Currículo salvo com sucesso!");
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6 max-w-4xl mx-auto p-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold tracking-tight">Criar Currículo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Componente de Upload de Foto */}
            <UploadFake />

            <hr className="border-muted" />

            {/* Campos de Experiência Profissional */}
            <ExperienciaFields />

            <hr className="border-muted" />

            {/* Campos de Formação Acadêmica */}
            <FormacaoFields />

            <hr className="border-muted" />

            {/* Input de Habilidades (Tags) */}
            <HabilidadesInput />

            <div className="flex justify-end pt-4">
              <Button type="submit" className="w-full sm:w-auto">
                Salvar Currículo
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </FormProvider>
  );
}