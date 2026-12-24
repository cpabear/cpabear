import ComponentTypes from "@theme-original/NavbarItem/ComponentTypes";
import ReaderSettingsNavbarItem from "@site/src/components/ReaderSettings";
import AskAINavbarItem from "@site/src/components/AskAI/NavbarItem";
import ThemePillNavbarItem from "@site/src/components/SiteNav/ThemePillNavbarItem";
import AccountNavbarItem from "@site/src/components/SiteNav/Account";

// Registers custom navbar item types for docusaurus.config.ts.
export default {
  ...ComponentTypes,
  "custom-readerSettings": ReaderSettingsNavbarItem,
  "custom-askAi": AskAINavbarItem,
  "custom-themePill": ThemePillNavbarItem,
  "custom-account": AccountNavbarItem,
};
