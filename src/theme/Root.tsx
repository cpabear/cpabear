import React, { type ReactNode } from "react";
import AskAIRoot from "@site/src/components/AskAI/Root";
import ImpersonationBar from "@site/src/components/Dashboard/ImpersonationBar";

// Docusaurus renders Root above every page and never unmounts it, so Ask AI's
// panel lives here and stays open as the reader moves between chapters. So
// does the bar that shows while an admin browses as a reader.
export default function Root({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <>
      {children}
      <AskAIRoot />
      <ImpersonationBar />
    </>
  );
}
