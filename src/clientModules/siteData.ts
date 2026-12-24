import type { ClientModule } from "@docusaurus/types";
import { enterPage } from "@site/src/components/SiteData/collect";
import { startSiteData } from "@site/src/components/SiteData/consent";

// Data about how people use the site, with or without an account, once they
// may be asked or told about it (src/components/SiteData; "Site data" in
// AGENTS.md). This starts it when the site loads and says which page the
// reader is on.

let started = false;

const siteData: ClientModule = {
  onRouteDidUpdate({ location }) {
    enterPage(location.pathname);
    if (started) return;
    started = true;
    startSiteData();
  },
};

export default siteData;
