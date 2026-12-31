"use client";

import { createContext, useContext, type ReactNode } from "react";

const Availability = createContext(false);
export function FormAvailability({ value, children }: { value: boolean; children: ReactNode }) {
  return <Availability.Provider value={value}>{children}</Availability.Provider>;
}

export const useFormAvailability = () => useContext(Availability);
