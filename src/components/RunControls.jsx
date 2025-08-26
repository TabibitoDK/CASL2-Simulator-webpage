import React from "react";
import { HStack, IconButton, Tooltip } from "@chakra-ui/react";
import { FiPlay, FiSkipForward, FiRotateCcw } from "react-icons/fi";

const RunControls = () => {
  return (
    <HStack spacing={2}>
      <Tooltip label="Step">
        <IconButton
          aria-label="Step"
          icon={<FiSkipForward />}
          size="sm"
          variant="ghost"
          onClick={() => console.log("step")}
        />
      </Tooltip>
      <Tooltip label="Run">
        <IconButton
          aria-label="Run"
          icon={<FiPlay />}
          size="sm"
          variant="ghost"
          onClick={() => console.log("run")}
        />
      </Tooltip>
      <Tooltip label="Reset">
        <IconButton
          aria-label="Reset"
          icon={<FiRotateCcw />}
          size="sm"
          variant="ghost"
          onClick={() => console.log("reset")}
        />
      </Tooltip>
    </HStack>
  );
};

export default RunControls;
