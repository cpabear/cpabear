import { Redirect } from "expo-router";

/** Where the app opens. It has no tab of its own (_layout.tsx). */
export default function Index(): React.JSX.Element {
  return <Redirect href="/textbooks" />;
}
