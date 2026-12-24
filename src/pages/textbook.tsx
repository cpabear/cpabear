import React from "react";
import Bookshelf from "@site/src/components/Bookshelf";

/** /textbook: the six exam sections as six books, each leading to its first
 *  page. */
export default function Textbook(): React.JSX.Element {
  return (
    <Bookshelf
      title="Textbook"
      tabTitle="Free CPA Exam Textbook for All Six Sections"
      lead="Six books, one for each section of the CPA exam, 100% free. Read them from start to finish, or open the chapter you need."
      description="Free CPA exam textbook for all six sections: FAR, AUD, REG, BAR, ISC, and TCP. Every chapter is 100% free to read, with no paywall and no account needed."
    />
  );
}
