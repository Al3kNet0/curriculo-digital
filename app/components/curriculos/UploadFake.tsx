"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useFormContext } from "react-hook-form";
import { Label } from "@/app/components/ui/label";
import { FiUploadCloud } from "react-icons/fi";
import { toast } from "sonner";

export default function UploadFake() {
  const { setValue } = useFormContext();
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simulação simples criando uma URL local do arquivo
      const fakeUrl = URL.createObjectURL(file);
      setPreview(fakeUrl);
      setValue("avatarUrl", fakeUrl);
      
      toast.success("Foto carregada temporariamente!");
    }
  };

  return (
    <div className="space-y-2">
      <Label>Foto de Perfil</Label>
      <div className="flex items-center gap-4">
        <label className="flex flex-col items-center justify-center w-24 h-24 border-2 border-dashed rounded-full cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900 overflow-hidden relative group text-muted-foreground">
          {preview ? (
            <Image src={preview} alt="Preview" className="w-full h-full object-cover" fill />
          ) : (
            <FiUploadCloud size={24} />
          )}
          <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
        </label>
        <div>
          <p className="text-sm font-medium">Faça o upload do seu avatar</p>
          <p className="text-xs text-muted-foreground">Formatos aceitos: PNG, JPG ou WEBP</p>
        </div>
      </div>
    </div>
  );
}