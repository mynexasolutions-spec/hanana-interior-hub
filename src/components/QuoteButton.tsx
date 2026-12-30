"use client";

import type { ReactNode } from "react";

export const QUOTE_EVENT = "open-quote";

type Props = { children: ReactNode; className?: string; service?: string; onOpen?: () => void };

export default function QuoteButton({ children, className, service = "", onOpen }: Props) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onOpen?.();
        window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: service }));
      }}
    >
      {children}
    </button>
  );
}
