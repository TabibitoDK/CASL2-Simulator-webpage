import React from "react";
import { HStack, Box, Text } from "@chakra-ui/react";

const Logo = () => {
  return (
    <HStack spacing={3} cursor="pointer" userSelect="none">
      <Box w="28px" h="28px" bg="gray.600" borderRadius="md" />
      <Text fontWeight="extrabold" fontSize="xl" color="blackAlpha.800" letterSpacing="wide">
        CASL2 SIM
      </Text>
    </HStack>
  );
};

export default Logo;
