import type { ReactNode } from "react";

/**
 * CSS uppercase turns „ß“ into „SS“ („FUSS“), and Poppins has no capital ẞ (U+1E9E). In text
 * set in capitals the ß therefore keeps its own form („FUß“), as the client asked for.
 */
export function keepEszett(text: string): ReactNode {
  if (!text.includes("ß")) return text;
  return text.split("ß").flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <span key={index} className="normal-case">
            ß
          </span>,
          part,
        ],
  );
}
