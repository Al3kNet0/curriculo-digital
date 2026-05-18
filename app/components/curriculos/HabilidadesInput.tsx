"use client";

import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { FiX } from "react-icons/fi";

export default function HabilidadesInput() {
  const { watch, setValue, formState: { errors } } = useFormContext();
  const [inputValue, setInputValue] = useState("");
  
  // Observa a lista de habilidades no formulário
  const habilidades: string[] = watch("habilidades") || [];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault();
      if (!habilidades.includes(inputValue.trim())) {
        setValue("habilidades", [...habilidades, inputValue.trim()], { shouldValidate: true });
      }
      setInputValue("");
    }
  };

  const removeHabilidade = (indexToRemove: number) => {
    setValue(
      "habilidades",
      habilidades.filter((_, index) => index !== indexToRemove),
      { shouldValidate: true }
    );
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="habilidades-input">Habilidades</Label>
      <Input
        id="habilidades-input"
        placeholder="Digite uma habilidade e aperte Enter"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      {errors.habilidades && (
        <p className="text-xs text-destructive">{errors.habilidades.message as string}</p>
      )}

      {/* Container de Tags de Habilidades */}
      <div className="flex flex-wrap gap-2 mt-2">
        {habilidades.map((hab, index) => (
          <span 
            key={index} 
            className="flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium"
          >
            {hab}
            <button 
              type="button" 
              onClick={() => removeHabilidade(index)}
              className="hover:bg-primary-foreground/20 rounded-full p-0.5"
            >
              <FiX size={14} />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}