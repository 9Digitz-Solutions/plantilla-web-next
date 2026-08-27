"use client";

import { ChakraProvider } from "@chakra-ui/react";
import { system } from "./system";
import { CacheProvider } from "@emotion/react";
import { chakraCache } from "./chakraCache";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CacheProvider value={chakraCache}>  
      <ChakraProvider value={system}>
        {children}
      </ChakraProvider>
    </CacheProvider>    
  );
}