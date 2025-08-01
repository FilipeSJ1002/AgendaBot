import { Box, Stack, useColorModeValue } from '@chakra-ui/react';
import { Route, Routes } from 'react-router-dom';
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProtectedRoutes from "./components/ProtectedRoutes";
import UserEdit from './pages/UserEdit';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import MyCalendar from './pages/MyCalendar';
import ToggleThemeButton from './components/ToggleThemeButton';
import ButtonBot from './components/ButtonBot';

function App() {
  const bg = useColorModeValue("gray.100", "gray.900"); // fundo adaptativo

  return (
    <Box minHeight="100vh" mt={'0px'} bg={bg} transition="background 0.3s ease"> {/*Configuração do fundo do site*/}
      <Box>
        <ToggleThemeButton/>
      </Box>
      <Stack>
        <Routes>  
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/calendar" element={<ProtectedRoutes><MyCalendar/></ProtectedRoutes>} />
          <Route path="/user-edit" element={<ProtectedRoutes><UserEdit/></ProtectedRoutes>} />
          <Route path="/about" element={<ProtectedRoutes><AboutUs/></ProtectedRoutes>} />
          <Route path="/contact" element={<ProtectedRoutes><Contact/></ProtectedRoutes>} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </Stack>
      <Box>
        <ButtonBot/>
      </Box>
    </Box>
  );
}

export default App;
