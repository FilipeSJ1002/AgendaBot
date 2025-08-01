import { Button } from '@chakra-ui/react';

interface ButtonConfigProps {
  width?: string;
  height?: string;
  type?: "button" | "submit" | "reset" | undefined;
  text: string;
  onClick?: () => void;
  isLoading?: boolean;
  isDisabled?: boolean;
}

const ButtonConfig: React.FC<ButtonConfigProps> = ({ width, height, type, text, onClick, isLoading = false, isDisabled = false }) => {
  return (
    <Button
      width={width || "200px"}
      height={height || "50px"}
      bg="#2bb3a3"
      color="white"
      borderRadius="12px"
      fontSize="lg"
      p="16px 20px"
      border="none"
      boxShadow="0 4px 10px rgba(43, 179, 163, 0.3)"
      transition="all 0.3s ease-in-out"
      _hover={{
        bg: "#24a095",
        transform: "scale(1.05)",
        boxShadow: "0 6px 12px rgba(43, 179, 163, 0.5)",
      }}
      _active={{
        bg: "#1e8b84",
      }}
      {...{ isLoading, isDisabled, onClick, type }}
    >
      {text}
    </Button>

  );
};

export default ButtonConfig;
