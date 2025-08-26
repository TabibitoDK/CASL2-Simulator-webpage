// src/theme/index.js
import { extendTheme } from "@chakra-ui/react";

const Tabs = {
  parts: ["root", "tab", "tablist", "tabpanel", "tabpanels", "indicator"],
  sizes: {
    compact: {
      tab: {
        h: "34px",
        px: 5,
        fontSize: "sm",
        lineHeight: "32px",
        fontWeight: "semibold",
      },
    },
  },
  variants: {
    // Browser-like tabs: short, rounded top, flat bottom.
    browser: {
      tablist: {
        bg: "blackAlpha.200",
        borderRadius: "md",
        px: 1,
        py: 1,
        alignItems: "end",
      },
      tab: {
        color: "whiteAlpha.800",
        borderRadius: "12px 12px 0 0",
        border: "1px solid",
        borderColor: "blackAlpha.300",
        borderBottom: "none",
        bg: "blackAlpha.400",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.10)",
        _hover: {
          bg: "blackAlpha.300",
        },
        _selected: {
          color: "black",
          bg: "white",
          borderColor: "blackAlpha.300",
          borderBottom: "none",
          boxShadow: "0 2px 4px rgba(0,0,0,0.20)",
        },
      },
      // Force a dark workspace no matter which tab is active
      tabpanel: {
        // Make every active panel surface white by default
        bg: "white",
        p: 0,
        h: "100%",
      },
    },
  },
  defaultProps: {
    size: "compact",
    variant: "browser",
  },
};

const theme = extendTheme({
  styles: {
    global: {
      "html, body, #root": { height: "100%" },
      body: { bg: "#2c2f36", color: "whiteAlpha.900" },
    },
  },
  components: { Tabs },
});

export default theme;
