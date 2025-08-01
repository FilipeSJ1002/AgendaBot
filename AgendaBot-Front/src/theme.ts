// theme.ts
import { extendTheme, ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false, // ou true se quiser seguir o sistema
};

const colors = {
  brand: {
    50: "#e0f7f5",
    100: "#b3e4df",
    200: "#80d1c8",
    300: "#4dbdb2",
    400: "#2bb3a3", // cor da logo
    500: "#219188",
    600: "#176e6a",
    700: "#0d4b4c",
    800: "#03292e",
    900: "#001416",
  },
};

const theme = extendTheme({
  config,
  colors,
  fonts: {
    heading: `'Outfit', sans-serif`,
    body: `'Outfit', sans-serif`,
  },
});

export default theme;
