import { createContext } from "react";
import type { foodI } from "../food";
import type React from "react";

export type DataContextType = {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  cat: foodI[];
  setCat: React.Dispatch<React.SetStateAction<foodI[]>>;
  showCart: boolean;
  setShowCart: React.Dispatch<React.SetStateAction<boolean>>;
};

export const dataContext = createContext<DataContextType | null>(null);