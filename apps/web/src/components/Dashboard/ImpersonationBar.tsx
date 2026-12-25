import React, { useState } from "react";
import { useLocation } from "@docusaurus/router";
import { VenetianMask } from "lucide-react";
import { useAskAI } from "@site/src/components/AskAI/store";
import { stopImpersonating } from "./api";
import { styles } from "./shared";

// While an admin browses as a reader (Impersonate on the admin pages), a
// lemon pill at the foot of every page says whose account this is, with
// Stop, which goes back to the admin's own account. The account pages say
// it in their own notice, so the pill stays off them. Whether an admin is
// impersonating comes from Ask AI's status, which the navbar loads.

export default function ImpersonationBar(): React.JSX.Element | null {
  const { status } = useAskAI();
  const { pathname } = useLocation();
  const [busy, setBusy] = useState(false);
  const user = status?.user;
  if (!user?.impersonating) return null;
  if (/^\/(account|admin)(\/|$)/.test(pathname)) return null;
  return (
    <div className={styles.impersonationBar} role="status">
      <VenetianMask size={16} aria-hidden />
      <span>
        Viewing as <strong>{user.name || user.email}</strong>
      </span>
      <button
        type="button"
        className={styles.impersonationStop}
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          const result = await stopImpersonating();
          if (!result.ok) setBusy(false);
        }}
      >
        {busy ? "Stopping..." : "Stop"}
      </button>
    </div>
  );
}
