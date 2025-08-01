import {
  Box,
  IconButton,
  Image,
  Text,
  useColorMode,
  useColorModeValue,
  Slide,
  CloseButton,
  Link,
} from "@chakra-ui/react";
import { useState } from "react";

export default function ButtonBot() {
  const { colorMode } = useColorMode();
  const [menuOpen, setMenuOpen] = useState(false);

  // Cores adaptadas ao tema atual
  const bgColor = "#FF9800";
  const hoverColor = useColorModeValue("#FB8C00", "#FFA726");
  const activeColor = useColorModeValue("#F57C00", "#FFB74D");

  const textColor = useColorModeValue("gray.800", "gray.100");
  const tooltipBg = useColorModeValue("gray.100", "gray.700");
  const tooltipBorder = useColorModeValue("gray.300", "gray.600");
  const menuBg = useColorModeValue("white", "gray.800");

  return (
    <>
      {!menuOpen && (
        <Box
          position="fixed"
          bottom="24px"
          right="24px"
          zIndex="1000"
          display="flex"
          alignItems="center"
        >
          {/* Balão de fala */}
          <Box
            bg={tooltipBg}
            borderRadius="12px"
            border={`1px solid ${tooltipBorder}`}
            p="8px 12px"
            mr="8px"
            color={textColor}
            fontSize="sm"
            boxShadow="md"
          >
            Olá... Posso te ajudar em algo?
          </Box>

          {/* Botão com imagem */}
          <IconButton
            aria-label="Abrir bot"
            icon={
              <Image
                src="/Bot-AgendaBot.svg"
                alt="Bot AgendaBot"
                boxSize="28px"
              />
            }
            isRound
            bg={bgColor}
            boxSize="52px"
            boxShadow="lg"
            _hover={{ bg: hoverColor, transform: "scale(1.05)" }}
            _active={{ bg: activeColor }}
            onClick={() => setMenuOpen(true)}
          />
        </Box>
      )}

      {/* Menu Lateral */}
      <Slide direction="right" in={menuOpen} style={{ zIndex: 2000 }}>
        <Box
          position="fixed"
          right="0"
          top="0"
          height="100vh"
          width="300px"
          bg={menuBg}
          boxShadow="xl"
          p="6"
        >
          <CloseButton onClick={() => setMenuOpen(false)} mb="4" />
          <Text fontWeight="bold" fontSize="lg" mb="2">
            Bot indisponível aqui
          </Text>
          <Text fontSize="sm">
            O bot ainda não foi integrado à página web. <br />
            No momento, está disponível apenas via Telegram. <br />
            <Link target="_blank" color={"blue.500"} href="https://t.me/TestingFSJ_bot"> Clique aqui para entrar</Link>
          </Text>
        </Box>
      </Slide>
    </>
  );
}
