import { createContext, useContext } from "react";
import type Lenis from "lenis";

export const LenisContext = createContext<Lenis | null>(null);

/** Access the Lenis smooth-scroll instance (null when reduced motion is on). */
export const useLenis = () => useContext(LenisContext);
