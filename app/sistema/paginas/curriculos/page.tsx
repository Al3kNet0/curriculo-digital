"use client";

import { useState, useMemo } from "react";
import { getCurriculos } from "@/app/lib/storage";
import CurriculoCard from "@/app/components/curriculos/CurriculoCard";
import Link from "next/link";

export default function CurriculosPage() {
  const [search, setSearch] = useState("");
  const data = useMemo(() => getCurriculos(), []);

  const filtered = useMemo(() => {
    return data.filter((c) =>
      c.nome.toLowerCase().includes(search.toLowerCase()) ||
      c.cargo.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, data]);

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-6">
      
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Currículos</h1>

        <Link
          href="/sistema/paginas/curriculos/novo"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Novo Currículo
        </Link>
      </div>

      <input
        className="border p-2 w-full rounded"
        placeholder="Buscar por nome ou cargo"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid gap-4">
        {filtered.length === 0 ? (
          <p className="text-center text-zinc-500">
            Nenhum currículo encontrado
          </p>
        ) : (
          filtered.map((c) => (
            <CurriculoCard key={c.id} curriculo={c} />
          ))
        )}
      </div>
    </div>
  );
}