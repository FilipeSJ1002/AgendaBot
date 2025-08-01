import {
  AbsoluteCenter,
  Box,
  Center,
  Flex,
  HStack,
  Text,
  VStack,
  Image,
  useColorModeValue
} from "@chakra-ui/react";
import ButtonConfig from "../components/ButtonConfig";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import ToggleThemeButton from '../components/ToggleThemeButton';
import LogoBot from "../components/LogoBot";


function Home() {
  const navigate = useNavigate();
  const { isAuthenticated, setIsAuthenticated } = useAuth();

  const goToLogin = () => navigate("/login");
  const goToRegister = () => navigate("/register");
  const goToCalendar = () => navigate("/calendar");
  const goToAbout = () => navigate("/about");
  const goToContact = () => navigate("/contact");
  const goToUserEdit = () => navigate("/user-edit");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh_token");
    setIsAuthenticated(false);
  };

  const bgColor = useColorModeValue("#f9f9f9", "#1a202c");
  const cardBg = useColorModeValue("white", "#2d3748");
  const primaryColor = "#2bb3a3";
  const textColor = useColorModeValue("#0d2d3d", "white");

  return (
    <Flex bg={bgColor} minH="100vh" align="center" justify="center" p={4}>
      <Box
        bg={cardBg}
        p={10}
        borderRadius="2xl"
        boxShadow="lg"
        w="full"
        maxW="600px"
        textAlign="center"
      >
        <Center mb={6}>
          <LogoBot/>
        </Center>

        <Text fontSize="3xl" fontWeight="bold" color={textColor} mb={4}>
          {isAuthenticated
            ? `Bem-vindo ao AgendaBot, ${localStorage.getItem("user_name")}!`
            : "Bem-vindo ao AgendaBot!"}
        </Text>
        
        <VStack spacing={4}>
          {isAuthenticated ? (
            <>
              <HStack spacing={4}>
                <ButtonConfig text="Calendário" onClick={goToCalendar} />
                <ButtonConfig text="Editar Perfil" onClick={goToUserEdit} />
              </HStack>
              <HStack spacing={4}>
                <ButtonConfig text="Sobre mim" onClick={goToAbout} />
                <ButtonConfig text="Contato" onClick={goToContact} />
              </HStack>
              <ButtonConfig text="Sair" onClick={logout} />
            </>
          ) : (
            <HStack spacing={4}>
              <ButtonConfig text="Entrar" onClick={goToLogin} />
              <ButtonConfig text="Cadastrar" onClick={goToRegister} />
            </HStack>
          )}
        </VStack>
      </Box>
    </Flex>
  );
}

export default Home;
