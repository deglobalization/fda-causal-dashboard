import { createContext, useContext, useState } from "react";
import { FDA_PIPELINE } from "../data/fdaPipeline";
import useDrugAnalysis from "../hooks/useDrugAnalysis";

const DrugContext = createContext(null);

export function DrugProvider({ children }) {
  const [selectedDrug, setSelectedDrug] = useState(0);
  const drug = FDA_PIPELINE[selectedDrug];
  const analysis = useDrugAnalysis(drug);

  return (
    <DrugContext.Provider value={{
      selectedDrug,
      setSelectedDrug,
      drug,
      ...analysis,
    }}>
      {children}
    </DrugContext.Provider>
  );
}

export function useDrug() {
  const ctx = useContext(DrugContext);
  if (!ctx) throw new Error("useDrug must be used within DrugProvider");
  return ctx;
}
