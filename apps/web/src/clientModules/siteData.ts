import type { ClientModule } from "@docusaurus/types";
import { enterPage } from "@site/src/components/SiteData/collect";
import { startSiteData } from "@site/src/components/SiteData/consent";

// Data about how people use the site, with or without an account, once they
// may be asked or told about it (src/components/SiteData; "Site data" in
// AGENTS.md). This starts it when the site loads and says which page the
// reader is on.

//
// It leaves out the chapters the mobile app shows in a web view (data-app; see
// custom.css), whose readers have no way to the privacy choices there.

let started = false;

const siteData: ClientModule = {
  onRouteDidUpdate({ location }) {
    if (document.documentElement.hasAttribute("data-app")) return;
    enterPage(location.pathname);
    if (started) return;
    started = true;
    startSiteData();
  },
};

export default siteData;
