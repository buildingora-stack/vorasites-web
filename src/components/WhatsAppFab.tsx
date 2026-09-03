import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { whatsAppHref } from "../lib/content";
import { EASE } from "./ui";
import { WhatsAppGlyph } from "./CTA";

export default function WhatsAppFab() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setShow(true), 1400);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Talk to VORASITES on WhatsApp — opens in a new tab"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="group fixed bottom-5 right-5 z-30 flex items-center gap-0 overflow-hidden border border-ink bg-ink py-3.5 pl-4 pr-4 text-paper transition-[gap,padding,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:gap-3 hover:bg-accent hover:pr-6 md:bottom-8 md:right-8"
        >
          <WhatsAppGlyph className="h-5 w-5 shrink-0" />
          <span className="max-w-0 whitespace-nowrap text-[0.72rem] font-bold uppercase tracking-[0.16em] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-w-[14rem] group-hover:opacity-100">
            Talk on WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
