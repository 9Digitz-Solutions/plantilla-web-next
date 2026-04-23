import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";
import { theme } from "@/src/common/theme";


const config = defineConfig({ theme });



export const system = createSystem(defaultConfig, config);