import React from "react";
import { Box, Center, Text } from "@chakra-ui/react";

const FlowTab = () => {
  return (
    <Box h="100%" p={4}>
      <Center
        h="100%"
        bg="#333741"
        border="1px solid"
        borderColor="blackAlpha.700"
        borderRadius="lg"
      >
        <Text color="whiteAlpha.800">Flow editor goes here</Text>
      </Center>
    </Box>
  );
};

export default FlowTab;
