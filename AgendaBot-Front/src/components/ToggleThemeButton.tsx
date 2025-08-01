// components/ToggleThemeButton.tsx
import { IconButton, useColorMode } from '@chakra-ui/react';
import { MoonIcon, SunIcon } from '@chakra-ui/icons';

export default function ToggleThemeButton() {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <IconButton
      aria-label="Alternar modo de cor"
      icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
      onClick={toggleColorMode}
      variant="ghost"
      position="fixed"        // Fica preso à tela
      top="10px"              // Distância do topo
      right="1rem"            // Distância da direita
      zIndex={9999}           // Sobre tudo
      size="md"
      colorScheme="teal"      // Verde-água (cor principal do AgendaBot)
      shadow="md"
      // _hover={{ bg: "teal.100" }}
    />
  );
}
