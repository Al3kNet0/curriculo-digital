import { Curriculo } from "./types";

const KEY = "curriculos";

export function getCurriculos(): Curriculo[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function saveCurriculos(data: Curriculo[]) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function addCurriculo(curriculo: Curriculo) {
  const data = getCurriculos();
  data.push(curriculo);
  saveCurriculos(data);
}

export function deleteCurriculo(id: string) {
  const data = getCurriculos();
  const filtered = data.filter((c) => c.id !== id);
  saveCurriculos(filtered);
}

export function updateCurriculo(updated: Curriculo) {
  const data = getCurriculos();
  const newData = data.map((c) =>
    c.id === updated.id ? updated : c
  );
  saveCurriculos(newData);
}