import React from "react";
import {
  HStack,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
} from "@chakra-ui/react";
import { ChevronDownIcon } from "@chakra-ui/icons";

const MenuGroup = ({ label, items = [] }) => (
  <Menu>
    <MenuButton as={Button} variant="ghost" size="sm" rightIcon={<ChevronDownIcon />}>
      {label}
    </MenuButton>
    <MenuList>
      {items.map((it) => (
        <MenuItem key={it.label} onClick={it.onClick}>
          {it.label}
        </MenuItem>
      ))}
    </MenuList>
  </Menu>
);

const Menubar = () => {
  return (
    <HStack spacing={2}>
      <MenuGroup
        label="File"
        items={[
          { label: "New", onClick: () => console.log("New") },
          { label: "Open…", onClick: () => console.log("Open") },
          { label: "Save", onClick: () => console.log("Save") },
        ]}
      />
      <MenuGroup
        label="Edit"
        items={[
          { label: "Undo", onClick: () => console.log("Undo") },
          { label: "Redo", onClick: () => console.log("Redo") },
          { label: "Preferences", onClick: () => console.log("Prefs") },
        ]}
      />
      <MenuGroup
        label="About"
        items={[
          { label: "Version", onClick: () => console.log("Version") },
          { label: "License", onClick: () => console.log("License") },
        ]}
      />
    </HStack>
  );
};

export default Menubar;
