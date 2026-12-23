import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RefreshCw, WifiOff } from "lucide-react";

export default function OfflineScreen() {
  const [isOffline, setIsOffline] = useState(
    () => (typeof navigator !== "undefined" ? !navigator.onLine : false)
  );
  const [checking, setChecking] = useState(false);
  const [stillOfflineMsg, setStillOfflineMsg] = useState(false);

  useEffect(() => {
    const goOffline = () => {
      setIsOffline(true);
      setStillOfflineMsg(false);
    };
    const goOnline = () => {
      setIsOffline(false);
      setChecking(false);
      setStillOfflineMsg(false);
    };

    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  const handleRetry = () => {
    setChecking(true);
    setStillOfflineMsg(false);
    window.setTimeout(() => {
      if (navigator.onLine) {
        setIsOffline(false);
      } else {
        setStillOfflineMsg(true);
      }
      setChecking(false);
    }, 550);
  };

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="offline-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32 }}
          className="fixed inset-0 z-[280] flex flex-col items-center justify-center bg-forestDeep text-onSecondary px-6 text-center"
        >
          {/* Ambient theme accent wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--accent-primary) 20%, transparent) 0%, transparent 58%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center max-w-md">
            {/* Concentric SVG Signal-Radar Wave radiating from >_P */}
            <div className="relative h-44 w-44 flex items-center justify-center mb-6">
              {[0, 0.55, 1.1].map((delay) => (
                <motion.span
                  key={delay}
                  aria-hidden="true"
                  initial={{ scale: 0.48, opacity: 0.6 }}
                  animate={{ scale: 1.45, opacity: 0 }}
                  transition={{
                    duration: 1.85,
                    repeat: Infinity,
                    delay,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 rounded-full"
                  style={{
                    border: "1.5px solid var(--accent-primary)",
                  }}
                />
              ))}

              <div className="relative h-24 w-24 rounded-3xl border border-onSecondary/20 bg-forest/70 flex items-center justify-center shadow-[0_0_32px_color-mix(in srgb,var(--accent-primary)_35%,transparent)]">
                <svg
                  viewBox="0 0 120 120"
                  fill="none"
                  className="h-16 w-16"
                  aria-hidden="true"
                >
                  <path
                    d="M24 38L44 60L24 82"
                    style={{ stroke: "var(--on-secondary)" }}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M46 82H64"
                    style={{ stroke: "var(--accent-primary)" }}
                    strokeWidth="8.5"
                    strokeLinecap="round"
                    className="brand-cursor-blink"
                  />
                  <path
                    d="M72 82V38H88C96 38 101 43 101 51C101 59 96 64 88 64H72"
                    style={{ stroke: "var(--accent-primary)" }}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-onSecondary/20 bg-forest/50 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-coral mb-4">
              <WifiOff size={12} aria-hidden="true" /> Connection Offline
            </span>

            <h2
              id="offline-title"
              className="font-serif font-semibold text-3xl sm:text-4xl leading-[1.08] text-onSecondary"
            >
              Signal Lost &mdash; <em className="italic font-normal text-coral">You&rsquo;re Offline</em>
            </h2>

            <p className="mt-3 text-[14.5px] leading-relaxed text-onSecondary/80">
              Check your internet connection to explore Priyanka&rsquo;s live builds &amp; demos.
            </p>

            <motion.button
              type="button"
              onClick={handleRetry}
              disabled={checking}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="coral-magnetic-glow mt-7 inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-coralInk shadow-[0_0_24px_color-mix(in srgb,var(--accent-primary)_45%,transparent)] hover:bg-onSecondary transition-colors disabled:opacity-75"
            >
              <RefreshCw
                size={14}
                className={checking ? "animate-spin" : ""}
                aria-hidden="true"
              />
              {checking ? "Checking..." : "Retry Connection"}
            </motion.button>

            {stillOfflineMsg && (
              <p
                role="status"
                className="mt-3 font-mono text-[11px] text-coral"
              >
                Still offline &mdash; please check your network and try again.
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
