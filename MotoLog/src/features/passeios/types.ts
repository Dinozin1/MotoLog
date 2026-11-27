export const NIVEIS = ['Fácil', 'Médio', 'Difícil'] as const;
export type Nivel = (typeof NIVEIS)[number];

export const ESTADOS = ['Por fazer', 'Feita'] as const;
export type Estado = (typeof ESTADOS)[number];

export type Passeio = {
  id: string;
  nome: string;
  distanciaKm: number;
  nivel: Nivel;
  estado: Estado;
  notas: string;
};
