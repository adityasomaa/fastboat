"use client";

import { useState } from "react";
import { I, ICON_SIZE } from "@/components/Icon";

// A mailto: link does nothing on a laptop with no mail app set as the default
// — most people there use Gmail in a browser tab — so the address can also be
// copied in one tap and pasted wherever they write email.
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard can be refused; the address is still on screen to select */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-[#0a4290] ring-1 ring-[#c3d5f2] transition hover:bg-[#e8effc]"
    >
      {copied ? (
        <I.check size={ICON_SIZE.sm} aria-hidden />
      ) : (
        <I.copy size={ICON_SIZE.sm} aria-hidden />
      )}
      <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
    </button>
  );
}
