import { createContext, useContext, useState } from "react";

const SidebarContext = createContext<any>(null);

export function SidebarProvider({ children }: any) {
  const [open, setOpen] = useState(true);

  return (
    <SidebarContext.Provider value={{ open, setOpen }}>
      {children}
    </SidebarContext.Provider>
  );
}

export const useSidebar = () => useContext(SidebarContext);
