"use client";

import type { ReactNode } from "react";
import { SerwistProvider } from "@serwist/next/react";

interface PwaProviderProps {
  children: ReactNode;
}

/** Registers the service worker built by `serwist build` (see serwist.config.mjs). */
export function PwaProvider({ children }: PwaProviderProps) {
  return (
    <SerwistProvider
      swUrl="/sw.js"
      disable={process.env.NODE_ENV === "development"}
      cacheOnNavigation={false}
      options={{ type: "classic" }}
    >
      {children}
    </SerwistProvider>
  );
}
