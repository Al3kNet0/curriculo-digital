// lib/types.ts
export type Experiencia = {
  empresa: string;
  cargo: string;
};

export type Formacao = {
  instituicao: string;
  curso: string;
};

export type Curriculo = {
  id: string;
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
  cpf: string;
  resumo: string;
  experiencias: Experiencia[];
  formacoes: Formacao[];
  habilidades: string[];
};