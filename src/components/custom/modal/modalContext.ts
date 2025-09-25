import { createContext } from 'react';

export interface ModalContextType {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
}

export const ModalContext = createContext<ModalContextType | undefined>(undefined);
