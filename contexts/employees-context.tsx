import React, { createContext, useContext, useState, useCallback } from 'react';

export type EmployeeRole = 'ingenieur' | 'technicien';
export type EmployeeStatus = 'actif' | 'inactif';

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: EmployeeRole;
  ligne?: string;
  status: EmployeeStatus;
}

const INITIAL_EMPLOYEES: Employee[] = [
  { id: '1', name: 'Jean Dupont', email: 'jean.dupont@factory.com', role: 'ingenieur', ligne: 'Ligne A', status: 'actif' },
  { id: '2', name: 'Marie Martin', email: 'marie.martin@factory.com', role: 'technicien', ligne: 'Ligne A', status: 'actif' },
  { id: '3', name: 'Pierre Bernard', email: 'pierre.bernard@factory.com', role: 'ingenieur', ligne: 'Ligne B', status: 'actif' },
  { id: '4', name: 'Sophie Laurent', email: 'sophie.laurent@factory.com', role: 'technicien', ligne: 'Ligne B', status: 'actif' },
  { id: '5', name: 'Luc Petit', email: 'luc.petit@factory.com', role: 'technicien', ligne: 'Ligne C', status: 'inactif' },
];

interface EmployeesContextType {
  employees: Employee[];
  addEmployee: (data: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, data: Partial<Employee>) => void;
  getEmployeeById: (id: string) => Employee | undefined;
}

const EmployeesContext = createContext<EmployeesContextType | undefined>(undefined);

export function EmployeesProvider({ children }: { children: React.ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);

  const addEmployee = useCallback((data: Omit<Employee, 'id'>) => {
    const id = String(Date.now());
    setEmployees((prev) => [...prev, { ...data, id }]);
  }, []);

  const updateEmployee = useCallback((id: string, data: Partial<Employee>) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...data } : e))
    );
  }, []);

  const getEmployeeById = useCallback((id: string) => {
    return employees.find((e) => e.id === id);
  }, [employees]);

  return (
    <EmployeesContext.Provider value={{ employees, addEmployee, updateEmployee, getEmployeeById }}>
      {children}
    </EmployeesContext.Provider>
  );
}

export function useEmployees() {
  const context = useContext(EmployeesContext);
  if (context === undefined) {
    throw new Error('useEmployees must be used within EmployeesProvider');
  }
  return context;
}

export const LIGNES = ['Ligne A', 'Ligne B', 'Ligne C'] as const;
