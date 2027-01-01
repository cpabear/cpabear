import React, { useEffect, useState } from "react";
import clsx from "clsx";
import { Check, Copy } from "lucide-react";
import { styles } from "./shared";

/** The ID of a slide, a figure, or a bear, which copies itself, to name it in a request
 *  for a change. */
export default function CopyId({ id, of }: { id: string; of: "slide" | "figure" | "bear" }): React.JSX.Element {
  const [state, setState] = useState<"ready" | "copied" | "failed">("ready");
  useEffect(() => {
    if (state === "ready") return;
    const timer = window.setTimeout(() => setState("ready"), 1500);
    return () => window.clearTimeout(timer);
  }, [state]);
  const Icon = state === "copied" ? Check : Copy;
  return (
    <button
      type="button"
      className={clsx(styles.textButton, styles.copyId, "cpab-tap")}
      aria-label={state === "copied" ? `Copied ${id}` : `Copy the ID ${id}`}
      title={`Copy the ${of}'s ID`}
      onClick={() => {
        navigator.clipboard.writeText(id).then(
          () => setState("copied"),
          () => setState("failed"),
        );
      }}
    >
      <Icon size={12} aria-hidden />
      {state === "copied" ? "Copied" : state === "failed" ? "Could not copy" : id}
    </button>
  );
}
