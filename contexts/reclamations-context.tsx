import React, { createContext, useContext, useState, useCallback } from 'react';

export type ReclamationStatus = 'nouvelle' | 'en_cours' | 'resolue';
export type ReclamationType = 'production' | 'compte_bloque' | 'probleme_systeme';

export interface Reclamation {
  id: string;
  title: string;
  description: string;
  type: ReclamationType;
  engineer?: string;
  responsable?: string;
  ligne?: string;
  date: string;
  status: ReclamationStatus;
  priority: 'haute' | 'moyenne' | 'basse';
}

const INITIAL_RECLAMATIONS: Reclamation[] = [
  {
    id: '1',
    title: 'Défaut de soudure sur Ligne A',
    description: 'Problème critique sur la machine de soudure - défauts visibles sur 15% des PCB.',
    type: 'production',
    engineer: 'Jean Dupont',
    ligne: 'Ligne A',
    date: '2025-02-15 09:30',
    status: 'nouvelle',
    priority: 'haute',
  },
  {
    id: '2',
    title: 'Arrêt capteur qualité',
    description: 'Le capteur de contrôle qualité ne détecte plus les défauts.',
    type: 'production',
    engineer: 'Pierre Bernard',
    ligne: 'Ligne B',
    date: '2025-02-14 14:00',
    status: 'en_cours',
    priority: 'haute',
  },
  {
    id: '3',
    title: 'Compte responsable bloqué',
    description: 'Le compte du responsable Sophie Bernard (Usine Marseille) est bloqué - impossible de se connecter.',
    type: 'compte_bloque',
    responsable: 'Sophie Bernard',
    date: '2025-02-15 08:45',
    status: 'nouvelle',
    priority: 'haute',
  },
  {
    id: '4',
    title: 'Erreur système d\'authentification',
    description: 'Problème généralisé de connexion - les utilisateurs ne peuvent plus accéder à la plateforme.',
    type: 'probleme_systeme',
    date: '2025-02-14 16:20',
    status: 'en_cours',
    priority: 'haute',
  },
  {
    id: '5',
    title: 'Synchronisation des données échouée',
    description: 'Les données des lignes de production ne se synchronisent plus correctement.',
    type: 'probleme_systeme',
    date: '2025-02-13 11:20',
    status: 'resolue',
    priority: 'moyenne',
  },
];

interface ReclamationsContextType {
  reclamations: Reclamation[];
  updateReclamation: (id: string, data: Partial<Reclamation>) => void;
}

const ReclamationsContext = createContext<ReclamationsContextType | undefined>(undefined);

export function ReclamationsProvider({ children }: { children: React.ReactNode }) {
  const [reclamations, setReclamations] = useState<Reclamation[]>(INITIAL_RECLAMATIONS);

  const updateReclamation = useCallback((id: string, data: Partial<Reclamation>) => {
    setReclamations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...data } : r))
    );
  }, []);

  return (
    <ReclamationsContext.Provider value={{ reclamations, updateReclamation }}>
      {children}
    </ReclamationsContext.Provider>
  );
}

export function useReclamations() {
  const context = useContext(ReclamationsContext);
  if (context === undefined) {
    throw new Error('useReclamations must be used within ReclamationsProvider');
  }
  return context;
}

export const RECLAMATION_TYPE_LABELS: Record<ReclamationType, string> = {
  production: 'Production',
  compte_bloque: 'Compte bloqué',
  probleme_systeme: 'Problème système',
};
