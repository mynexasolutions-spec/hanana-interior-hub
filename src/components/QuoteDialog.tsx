"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { QUOTE_EVENT } from "./QuoteButton";
import QuoteForm from "./QuoteForm";

export default function QuoteDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState("");

  useEffect(() => {
    const open = (e: Event) => {
      setService((e as CustomEvent<string>).detail);
      if (!ref.current?.open) ref.current?.showModal();
    };
    window.addEventListener(QUOTE_EVENT, open);
    return () => window.removeEventListener(QUOTE_EVENT, open);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog ref={ref} className="quote" aria-labelledby="quote-title" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="quote-in">
        <button type="button" className="icon-btn quote-close" aria-label="Close" onClick={close}>
          <X size={20} />
        </button>
        <h2 id="quote-title">Get a Free Quote</h2>
        <p>Tell us what you need. Your details open in WhatsApp, ready to send to us.</p>
        <QuoteForm service={service} onServiceChange={setService} onSent={close} />
      </div>
    </dialog>
  );
}
