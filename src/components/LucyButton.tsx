"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { X, Minus, Maximize2, Minimize2, RotateCcw } from "lucide-react";

export default function LucyButton() {
  const pathname = usePathname();
  const isPricingRoute = pathname?.startsWith("/store");
  const [isOpen, setIsOpen] = useState(false);
  const [iframeSrc, setIframeSrc] = useState("");
  const [isPortalHost, setIsPortalHost] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsPortalHost(window.location.hostname.includes("portal.homeo.healthcare"));
    }
  }, []);

  useEffect(() => {
    if (isPricingRoute) {
      setIsOpen(false);
      setIsFullscreen(false);
    }
  }, [isPricingRoute]);

  // Listen to postMessage event for toggling fullscreen or closing
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const iframe = document.getElementById("lucy-iframe") as HTMLIFrameElement | null;
      if (event.origin !== window.location.origin || event.source !== iframe?.contentWindow) return;
      if (event.data) {
        if (event.data.type === 'toggle-fullscreen') {
          setIsFullscreen(!!event.data.isFullscreen);
        } else if (event.data.type === 'close-lucy') {
          setIsOpen(false);
        } else if (event.data.type === 'reset-assessments') {
          if (typeof window !== "undefined") {
            localStorage.removeItem('homeo_health_digital_twin_2026_v2');
            window.location.reload();
          }
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Expose openLucyTab globally to allow parent pages to open specific tabs in Lucy
  useEffect(() => {
    if (typeof window !== "undefined") {
      (window as any).openLucyTab = (tab: string) => {
        if (!hasOpened) {
          setIframeSrc(`/lucy/index.html?embed=true&publicGuide=true&v=2.6.0&tab=${encodeURIComponent(tab)}`);
          setHasOpened(true);
        } else {
          const iframe = document.getElementById('lucy-iframe') as HTMLIFrameElement;
          if (iframe) {
            iframe.contentWindow?.postMessage({ type: 'open-tab', tab }, window.location.origin);
          }
        }
        setIsOpen(true);
      };
    }
    return () => {
      if (typeof window !== "undefined") {
        delete (window as any).openLucyTab;
      }
    };
  }, [hasOpened, iframeSrc]);

  // Open iframe on demand
  const handleToggle = () => {
    if (!hasOpened) {
      setIframeSrc("/lucy/index.html?embed=true&publicGuide=true&v=2.6.0");
      setHasOpened(true);
    }
    if (isOpen) {
      setIsFullscreen(false);
    }
    setIsOpen(!isOpen);
  };

  if (pathname?.startsWith("/admin") || isPortalHost || isPricingRoute) return null;

  return (
    <>
      {/* Chat Window Frame */}
      {hasOpened && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 15 }}
          animate={{
            opacity: isOpen ? 1 : 0,
            scale: isOpen ? 1 : 0.92,
            y: isOpen ? 0 : 15,
            pointerEvents: isOpen ? "auto" : "none",
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={`fixed z-50 bg-[#F8FAFC] dark:bg-[#090E17] border border-teal-500/30 shadow-[0_12px_40px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col origin-bottom-right transition-all duration-300 ${
            isFullscreen ? "rounded-none border-none" : "rounded-2xl"
          }`}
          style={
            isFullscreen
              ? {
                  width: "100vw",
                  height: "100vh",
                  maxHeight: "100vh",
                  bottom: "0",
                  right: "0",
                }
              : {
                  width: "min(420px, calc(100vw - 32px))",
                  height: "660px",
                  maxHeight: "calc(100vh - 200px)",
                  bottom: "168px",
                  right: "24px",
                }
          }
        >
          {/* Custom Window Header / Control Bar (Prevents overlap with iframe controls) */}
          <div className="h-9 bg-slate-900/95 dark:bg-[#060B11] border-b border-teal-500/20 px-3.5 flex items-center justify-between text-[11px] font-bold text-teal-400/90 select-none shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none" />
              <span>Lucy · AI Clinic Guide</span>
            </div>
            <div className="flex items-center gap-1.5">
              {/* Reset/Reload Button */}
              <button
                onClick={() => {
                  const iframe = document.getElementById('lucy-iframe') as HTMLIFrameElement;
                  if (iframe) {
                    // Force refresh iframe source to reload
                    iframe.src = iframeSrc;
                  }
                }}
                className="w-5.5 h-5.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                title="Reset/Restart Chat Session"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              {/* Minimize Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="w-5.5 h-5.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                title="Minimize (Keep Chat)"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              {/* Fullscreen Button */}
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="w-5.5 h-5.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
              >
                {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
              {/* Close Button */}
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsFullscreen(false);
                }}
                className="w-5.5 h-5.5 rounded-md hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 flex items-center justify-center transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Embedded Iframe */}
          <iframe
            id="lucy-iframe"
            src={iframeSrc}
            className="w-full flex-1 border-none bg-transparent"
            allow="microphone; autoplay"
          />
        </motion.div>
      )}

      {/* Floating launcher bubble */}
      <div 
        className={`fixed z-50 items-center gap-3 ${isPricingRoute ? "hidden md:flex" : "flex"}`}
        style={{ bottom: "96px", right: "24px" }}
      >

        {!isOpen && <span className="rounded-full bg-white/95 dark:bg-slate-900 shadow-sm border border-teal-200 px-3 py-2 text-xs font-semibold text-teal-800 dark:text-teal-200">Ask Lucy</span>}
        {/* Bubble Launcher */}
        <motion.button
          onClick={handleToggle}
          aria-label="Ask Lucy, AI clinic guide"
          aria-expanded={isOpen}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center justify-center w-14 h-14 rounded-full glass-panel shadow-[0_8px_32px_rgba(20,184,166,0.15)] hover:shadow-[0_12px_40px_rgba(20,184,166,0.25)] border-white/50 group transition-all duration-300 cursor-pointer overflow-visible"
        >
          {/* Pulse animation rings */}
          <span className="absolute inset-0 rounded-full bg-teal-500/10 animate-ping motion-reduce:animate-none opacity-75" />
          
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-teal-500/10 via-aqua/10 to-lavender/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />

          {/* Avatar graphic inside the bubble launcher */}
          <img
            src="/lucy/assets/lucy_guide.webp"
            alt="Lucy, AI clinic guide"
            className="w-full h-full rounded-full object-cover z-10"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              const parent = e.currentTarget.parentElement;
              if (parent) {
                const iconSpan = parent.querySelector(".fallback-icon");
                if (iconSpan) iconSpan.classList.remove("hidden");
              }
            }}
          />
          <span className="fallback-icon hidden z-10 text-xl">🩺</span>

          {/* Online green indicator badge */}
          <span className="absolute bottom-0 right-0 flex h-3.5 w-3.5 z-20">
            <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#FAF9F6] dark:border-slate-950"></span>
          </span>
        </motion.button>
      </div>
    </>
  );
}
