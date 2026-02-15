import React, { createContext, useContext, useState, useCallback } from 'react';

export type ResponsableStatus = 'actif' | 'bloque' | 'inactif';

export interface Responsable {
  id: string;
  name: string;
  email: string;
  usine: string;
  status: ResponsableStatus;
}

const INITIAL_RESPONSABLES: Responsable[] = [
  { id: '1', name: 'Responsable Usine', email: 'manager@factory.com', usine: 'Usine Paris', status: 'actif' },
  { id: '2', name: 'Pierre Martin', email: 'pierre.martin@usine.fr', usine: 'Usine Lyon', status: 'actif' },
  { id: '3', name: 'Sophie Bernard', email: 'sophie.bernard@usine.fr', usine: 'Usine Marseille', status: 'bloque' },
];

interface ResponsablesContextType {
  responsables: Responsable[];
  addResponsable: (data: Omit<Responsable, 'id'>) => void;
  updateResponsable: (id: string, data: Partial<Responsable>) => void;
  getResponsableById: (id: string) => Responsable | undefined;
}

const ResponsablesContext = createContext<ResponsablesContextType | undefined>(undefined);

export function ResponsablesProvider({ children }: { children: React.ReactNode }) {
  const [responsables, setResponsables] = useState<Responsable[]>(INITIAL_RESPONSABLES);

  const addResponsable = useCallback((data: Omit<Responsable, 'id'>) => {
    const id = String(Date.now());
    setResponsables((prev) => [...prev, { ...data, id }]);
  }, []);

  const updateResponsable = useCallback((id: string, data: Partial<Responsable>) => {
    setResponsables((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...data } : r))
    );
  }, []);

  const getResponsableById = useCallback((id: string) => {
    return responsables.find((r) => r.id === id);
  }, [responsables]);

  return (
    <ResponsablesContext.Provider value={{ responsables, addResponsable, updateResponsable, getResponsableById }}>
      {children}
    </ResponsablesContext.Provider>
  );
}

export function useResponsables() {
  const context = useContext(ResponsablesContext);
  if (context === undefined) {
    throw new Error('useResponsables must be used within ResponsablesProvider');
  }
  return context;
}
