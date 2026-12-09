"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";

const HIDDEN_PREFIXES = ["/admin", "/login", "/patient", "/doctor", "/store"];

export default function StickyMobileCTA() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const isHiddenRoute = HIDDEN_PREFIXES.some((prefix) =>
    pathname?.startsWith(prefix)
  );

  useEffect(() => {
    if (isHiddenRoute) {
      setVisible(false);
      return;
    }

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const threshold = docHeight > 0 ? docHeight * 0.3 : 360;
      setVisible(window.scrollY > Math.max(threshold, 280));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHiddenRoute]);

  if (isHiddenRoute || !visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden px-4 pb-3 pt-2 bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/95 to-transparent dark:from-slate-950 dark:via-slate-950/95 pointer-events-none">
      <div className="pointer-events-auto flex items-center justify-between gap-3 rounded-2xl border border-mint/30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-2.5 shadow-lg">
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#1A2421] dark:text-white truncate">
            Dr. Narayan Jethwani
          </p>
          <p className="text-[10px] text-slate-600 dark:text-slate-400 truncate">
            Online &amp; Baner, Pune OPD
          </p>
        </div>
        <Link
          href="/#booking"
          className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-mint hover:bg-mint-dark text-white px-4 py-2 text-xs font-bold tracking-wide transition-colors"
        >
          <CalendarCheck className="w-3.5 h-3.5" />
          Book Consultation
        </Link>
      </div>
    </div>
  );
}
