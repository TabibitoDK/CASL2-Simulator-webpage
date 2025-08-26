import React from "react";
import { Box, Flex } from "@chakra-ui/react";

/**
 * Mimics your screenshot: a left slim pane and a main editor pane.
 */
const CodeTab = () => {
  return (
    <Flex h="100%" p={4} gap={4}>
      <Box
        w={{ base: "220px", md: "280px" }}
        bg="#cfcfcf"
        border="2px solid"
        borderColor="blue.400"
        borderRadius="lg"
      />
      <Box
        flex="1"
        bg="#cfcfcf"
        border="1px solid"
        borderColor="blackAlpha.700"
        borderRadius="lg"
      />
    </Flex>
  );
};

export default CodeTab;
