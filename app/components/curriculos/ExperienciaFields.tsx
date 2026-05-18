"use client";

import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { FiPlus, FiTrash2 } from "react-icons/fi"; // React Icons

type ExperienciaError = {
  empresa?: { message?: string };
  cargo?: { message?: string };
};

export default function ExperienciaFields() {
  const { register, control, formState: { errors } } = useFormContext();
  const experienciaErrors = errors.experiencias as ExperienciaError[] | undefined;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "experiencias",
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Experiência Profissional</h3>
        <Button 
          type="button" 
          variant="outline" 
          size="sm" 
          onClick={() => append({ empresa: "", cargo: "" })}
          className="gap-2"
        >
          <FiPlus /> Adicionar
        </Button>
      </div>

      {fields.map((field, index) => (
        <div key={field.id} className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end border p-4 rounded-lg bg-slate-50/50 dark:bg-slate-900/50 relative">
          <div className="space-y-2">
            <Label>Empresa</Label>
            <Input {...register(`experiencias.${index}.empresa`)} placeholder="Ex: Google" />
            {experienciaErrors?.[index]?.empresa?.message && (
              <p className="text-xs text-destructive">{experienciaErrors?.[index]?.empresa?.message}</p>
            )}
          </div>

          <div className="space-y-2 pr-10">
            <Label>Cargo</Label>
            <Input {...register(`experiencias.${index}.cargo`)} placeholder="Ex: Desenvolvedor Front-end" />
            {experienciaErrors?.[index]?.cargo && (
              <p className="text-xs text-destructive">{experienciaErrors?.[index]?.cargo?.message}</p>
            )}
          </div>

          {fields.length > 1 && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => remove(index)}
              className="absolute right-2 top-2 text-destructive hover:text-destructive/90"
            >
              <FiTrash2 size={18} />
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}