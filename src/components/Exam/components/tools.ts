import { Calculator, CircleQuestionMark, ListChecks, type LucideIcon, Sheet } from "lucide-react";

import type { ExamTool } from "@site/src/components/Practice/settings";

/** The tools of the bar, in its order: what the bar and the settings call them,
 *  and their icons. */
export const TOOLS: readonly { id: ExamTool; name: string; Icon: LucideIcon }[] = [
  { id: "calculator", name: "Calculator", Icon: Calculator },
  { id: "spreadsheet", name: "Spreadsheet", Icon: Sheet },
  { id: "overview", name: "Overview", Icon: ListChecks },
  { id: "help", name: "Help", Icon: CircleQuestionMark },
];
