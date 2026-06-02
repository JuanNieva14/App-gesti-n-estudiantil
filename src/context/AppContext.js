import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [estudiante, setEstudiante] = useState(null);
  const [periodo, setPeriodo] = useState(1);

  return (
    <AppContext.Provider value={{ usuario, setUsuario, estudiante, setEstudiante, periodo, setPeriodo }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
