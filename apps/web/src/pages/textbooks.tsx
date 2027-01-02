import React from "react";
import Bookshelf from "@site/src/components/Bookshelf";

/** /textbooks: the six exam sections as six books, each leading to its first
 *  page. */
export default function Textbooks(): React.JSX.Element {
  return (
    <Bookshelf
      title="Textbooks"
      tabTitle="Free CPA Exam Textbooks for All Six Sections"
      lead="Six books, one for each section of the CPA exam, 100% free. Read them from start to finish, or open the chapter you need."
      description="Free CPA exam textbooks for all six sections: FAR, AUD, REG, BAR, ISC, and TCP. Every chapter is 100% free to read, with no paywall and no account needed."
    />
  );
}
