"use client";

import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { FiPlus, FiTrash2 } from "react-icons/fi";

type FormValues = { formacoes: { instituicao: string; curso: string }[] };

export default function FormacaoFields() {
  const { register, control, formState: { errors } } = useFormContext<FormValues>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "formacoes",
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Formação Acadêmica</h3>
        <Button 
          type="button" 
          variant="outline" 
          size="sm" 
          onClick={() => append({ instituicao: "", curso: "" })}
          className="gap-2"
        >
          <FiPlus /> Adicionar
        </Button>
      </div>

      {fields.map((field, index) => (
        <div key={field.id} className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end border p-4 rounded-lg bg-slate-50/50 dark:bg-slate-900/50 relative">
          <div className="space-y-2">
            <Label>Instituição</Label>
            <Input {...register(`formacoes.${index}.instituicao`)} placeholder="Ex: USP" />
            {errors.formacoes?.[index]?.instituicao?.message && (
              <p className="text-xs text-destructive">{errors.formacoes?.[index]?.instituicao?.message}</p>
            )}
          </div>

          <div className="space-y-2 pr-10">
            <Label>Curso</Label>
            <Input {...register(`formacoes.${index}.curso`)} placeholder="Ex: Ciência da Computação" />
            {errors.formacoes?.[index]?.curso?.message && (
              <p className="text-xs text-destructive">{errors.formacoes[index].curso?.message}</p>
            )}
          </div>

          {fields.length > 1 && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => remove(index)}
              className="absolute right-2 top-2 text-destructive"
            >
              <FiTrash2 size={18} />
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}