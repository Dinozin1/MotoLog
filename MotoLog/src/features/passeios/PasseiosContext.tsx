import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Passeio } from './types';

type PasseiosCtx = {
  passeios: Passeio[];
  adicionar: (dados: Omit<Passeio, 'id'>) => void;
  atualizar: (passeio: Passeio) => void;
  eliminar: (id: string) => void;
  alternarEstado: (id: string) => void;
};

const PasseiosContext = createContext<PasseiosCtx | undefined>(undefined);

// Dados de exemplo (não ficam guardados quando a app fecha)
const INICIAIS: Passeio[] = [
  { id: '1', nome: 'Serra da Arrábida', distanciaKm: 85, nivel: 'Médio', estado: 'Feita', notas: 'Estrada com muitas curvas.' },
  { id: '2', nome: 'Marginal Cascais', distanciaKm: 60, nivel: 'Fácil', estado: 'Feita', notas: '' },
  { id: '3', nome: 'Serra de Sintra', distanciaKm: 120, nivel: 'Difícil', estado: 'Por fazer', notas: 'Ir cedo, muito trânsito.' },
  { id: '4', nome: 'Costa Vicentina', distanciaKm: 210, nivel: 'Médio', estado: 'Por fazer', notas: 'Planear paragem para almoço.' },
];

export function PasseiosProvider({ children }: { children: ReactNode }) {
  const [passeios, setPasseios] = useState<Passeio[]>(INICIAIS);

  const adicionar = (dados: Omit<Passeio, 'id'>) =>
    setPasseios((atual) => [...atual, { ...dados, id: Date.now().toString() }]);

  const atualizar = (passeio: Passeio) =>
    setPasseios((atual) => atual.map((p) => (p.id === passeio.id ? passeio : p)));

  const eliminar = (id: string) =>
    setPasseios((atual) => atual.filter((p) => p.id !== id));

  const alternarEstado = (id: string) =>
    setPasseios((atual) =>
      atual.map((p) =>
        p.id === id ? { ...p, estado: p.estado === 'Feita' ? 'Por fazer' : 'Feita' } : p
      )
    );

  return (
    <PasseiosContext.Provider value={{ passeios, adicionar, atualizar, eliminar, alternarEstado }}>
      {children}
    </PasseiosContext.Provider>
  );
}

export function usePasseios() {
  const ctx = useContext(PasseiosContext);
  if (!ctx) throw new Error('usePasseios tem de ser usado dentro de PasseiosProvider');
  return ctx;
}
