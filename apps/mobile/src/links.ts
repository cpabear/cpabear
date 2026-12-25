import * as Linking from "expo-linking";
import { router, type Href } from "expo-router";
import { openBrowserAsync } from "expo-web-browser";
import { TABS } from "./places";

// Going to a screen, or out of the app. places.ts has the addresses.

/** Opens an address that the app has no screen for. */
export function openOutside(address: string): void {
  const opened = /^https?:/.test(address)
    ? openBrowserAsync(address)
    : /^(mailto|tel):/.test(address)
      ? Linking.openURL(address)
      : Promise.resolve();
  opened.catch((error: unknown) => console.warn(`Could not open ${address}`, error));
}

export function go(href: string): void {
  // The tabs are already under every other screen.
  if (TABS.includes(href)) router.dismissTo(href as Href);
  else router.push(href as Href);
}
