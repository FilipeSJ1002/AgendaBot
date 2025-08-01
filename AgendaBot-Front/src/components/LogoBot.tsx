import { Image } from "@chakra-ui/react";
import { useColorMode } from "@chakra-ui/react";
import Logo from "../../public/Logo-AgendaBot.svg";
import LogoDarkMode from "../../public/LogoDarkMode-AgendaBot.svg";

export default function LogoBot() {
  const { colorMode } = useColorMode();

  const logoSrc = colorMode === "light" ? Logo : LogoDarkMode;

  return <Image src={logoSrc} alt="AgendaBot Logo" boxSize="120px" />;
}
