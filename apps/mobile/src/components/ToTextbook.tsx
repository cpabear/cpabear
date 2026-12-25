import { router } from "expo-router";
import { useEffect } from "react";

/** For an address the app has no screen for: goes back to the tabs. */
export default function ToTextbook(): null {
  useEffect(() => router.dismissTo("/textbook"), []);
  return null;
}
