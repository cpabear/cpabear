import { router } from "expo-router";
import { useEffect } from "react";

/** For an address the app has no screen for: goes back to the tabs. */
export default function ToTextbooks(): null {
  useEffect(() => router.dismissTo("/textbooks"), []);
  return null;
}
