import ComponentTypes from "@theme-original/NavbarItem/ComponentTypes";
import ReaderSettingsNavbarItem from "@site/src/components/ReaderSettings";
import AskAINavbarItem from "@site/src/components/AskAI/NavbarItem";
import SectionLinkNavbarItem from "@site/src/components/SiteNav/SectionLink";
import ThemePillNavbarItem from "@site/src/components/SiteNav/ThemePillNavbarItem";
import AccountNavbarItem from "@site/src/components/SiteNav/Account";
import DrawerSectionsNavbarItem from "@site/src/components/SiteNav/DrawerSections";

// Registers custom navbar item types for docusaurus.config.ts.
export default {
  ...ComponentTypes,
  "custom-readerSettings": ReaderSettingsNavbarItem,
  "custom-askAi": AskAINavbarItem,
  "custom-sectionLink": SectionLinkNavbarItem,
  "custom-themePill": ThemePillNavbarItem,
  "custom-account": AccountNavbarItem,
  "custom-drawerSections": DrawerSectionsNavbarItem,
};
