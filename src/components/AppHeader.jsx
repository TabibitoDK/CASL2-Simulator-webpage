import React from "react";
import { Box, Flex, HStack, Text } from "@chakra-ui/react";
import Logo from "./Logo";
import Menubar from "./Menubar";
import RunControls from "./RunControls";

const AppHeader = () => {
  return (
    <Box bg="whiteAlpha.900" borderBottom="1px solid" borderColor="blackAlpha.200">
      <Flex
        align="center"
        justify="space-between"
        px={3}
        py={2}
        gap={3}
      >
        <HStack spacing={4}>
          <Logo />
          <Menubar />
        </HStack>

        <HStack spacing={5}>
          <Text fontSize="sm" fontWeight="semibold">Run simulation</Text>
          <RunControls />
        </HStack>
      </Flex>
    </Box>
  );
};

export default AppHeader;
