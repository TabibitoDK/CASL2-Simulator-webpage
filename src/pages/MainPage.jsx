import React from "react";
import {
  Box,
  Flex,
  Tabs,
  TabList,
  TabPanels,
  TabPanel,
  Tab,
  useToken,
} from "@chakra-ui/react";
import { motion, AnimatePresence } from "framer-motion";
import AppHeader from "../components/AppHeader";
import CodeTab from "../tabs/CodeTab";
import FlowTab from "../tabs/FlowTab";
import CircuitTab from "../tabs/CircuitTab";

const MotionBox = motion(Box);

const MainPage = () => {
  const [tabIndex, setTabIndex] = React.useState(0);
  const panelBorder = useToken("colors", "blackAlpha.500");

  const TAB_H = 34; // compact height

  return (
    <Flex direction="column" h="100vh" bg="#2c2f36">
      <AppHeader />

      <Box px={4} py={3} flex="1" overflow="hidden">
        <Tabs index={tabIndex} onChange={setTabIndex} variant="unstyled" h="100%">
          {/* Tab strip, left-constrained */}
          <Box w={{ base: "100%", lg: "50%" }} pr={4}>
            <TabList display="grid" gridTemplateColumns="repeat(3, 1fr)" gap={2}>
              {["Code", "Flow", "Circuit"].map((label, i) => (
                <Tab
                  key={label}
                  h={`${TAB_H}px`}
                  px={6}
                  fontSize="sm"
                  fontWeight="semibold"
                  lineHeight={`${TAB_H - 2}px`}
                  color={tabIndex === i ? "black" : "whiteAlpha.800"}
                  borderRadius="12px 12px 0 0"   // Rounded top only
                  border="1px solid"
                  borderColor="blackAlpha.300"
                  borderBottom="none"
                  bg={tabIndex === i ? "white" : "blackAlpha.400"}
                  boxShadow={
                    tabIndex === i
                      ? "0 2px 4px rgba(0,0,0,0.2)"
                      : "inset 0 1px 0 rgba(255,255,255,0.1)"
                  }
                  transition="all .15s ease"
                  _hover={{
                    bg: tabIndex === i ? "white" : "blackAlpha.300",
                  }}
                >
                  {label}
                </Tab>
              ))}
            </TabList>
          </Box>

          {/* Content panel */}
          <Box
            mt={0}
            bg="white"
            borderRadius="0 12px 12px 12px"
            border="1px solid"
            borderColor="blackAlpha.300"
            h={`calc(100% - ${TAB_H + 20}px)`}
            overflow="hidden"
          >
            <TabPanels h="100%">
              {[<CodeTab />, <FlowTab />, <CircuitTab />].map((panel, i) => (
                <TabPanel key={i} p={0} h="100%">
                  <AnimatePresence mode="wait">
                    {tabIndex === i && (
                      <MotionBox
                        key={i}
                        h="100%"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                      >
                        {panel}
                      </MotionBox>
                    )}
                  </AnimatePresence>
                </TabPanel>
              ))}
            </TabPanels>
          </Box>
        </Tabs>
      </Box>
    </Flex>
  );
};

export default MainPage;
