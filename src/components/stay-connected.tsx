"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BellRing, X } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type StayConnectedContextValue = {
  openStayConnected: () => void;
};

const StayConnectedContext =
  createContext<StayConnectedContextValue | null>(null);

export function useStayConnected() {
  const context = useContext(StayConnectedContext);

  if (!context) {
    throw new Error(
      "useStayConnected must be used within a StayConnectedProvider",
    );
  }

  return context;
}

export function StayConnectedProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openStayConnected = useCallback(() => setIsOpen(true), []);
  const closeStayConnected = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ openStayConnected }),
    [openStayConnected],
  );

  return (
    <StayConnectedContext.Provider value={value}>
      {children}
      <StayConnectedDialog open={isOpen} onClose={closeStayConnected} />
    </StayConnectedContext.Provider>
  );
}

type StayConnectedButtonProps = {
  variant?: "secondary" | "inverse";
  className?: string;
};

export function StayConnectedButton({
  variant = "secondary",
  className,
}: StayConnectedButtonProps) {
  const { openStayConnected } = useStayConnected();

  const variants = {
    secondary:
      "border border-line bg-white/90 text-forest shadow-sm hover:-translate-y-0.5 hover:border-forest/30 hover:bg-sage/50",
    inverse:
      "bg-lime text-forest shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:bg-lime-soft",
  };

  return (
    <button
      type="button"
      onClick={openStayConnected}
      aria-haspopup="dialog"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] transition duration-300 ${variants[variant]} ${className ?? ""}`}
    >
      <BellRing aria-hidden="true" className="size-4" strokeWidth={2} />
      Stay Connected
    </button>
  );
}

function StayConnectedDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    lastActiveElement.current = document.activeElement as HTMLElement | null;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const focusableElements = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]):not([tabindex="-1"]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusableElements.length === 0) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      lastActiveElement.current?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center p-4 sm:items-center sm:p-6"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-forest-dark/65 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="stay-connected-title"
            aria-describedby="stay-connected-description"
            className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-[1.75rem] bg-white p-6 shadow-[0_40px_100px_-24px_rgba(11,36,23,0.55)] sm:p-8"
            initial={
              reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.98 }
            }
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-24 size-56 rounded-full bg-sage"
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-6">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-sage text-forest">
                  <BellRing
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={2}
                  />
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close dialog"
                  className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-white/80 text-muted transition hover:border-forest/25 hover:text-forest"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>

              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.26em] text-moss">
                Launch updates
              </p>
              <h2
                id="stay-connected-title"
                className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-forest sm:text-[1.75rem]"
              >
                Stay connected with Real Sweetner
              </h2>
              <p
                id="stay-connected-description"
                className="mt-4 text-sm leading-6 text-muted"
              >
                Our official website is almost ready. Launch details for Real
                Sweetner will be shared on this website as soon as they are
                announced.
              </p>

              <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-line bg-cream px-4 py-3.5">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold text-forest">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-forest opacity-60" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-forest" />
                  </span>
                  Website coming soon
                </span>
                <span className="h-4 w-px bg-line" aria-hidden="true" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                  2026
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 w-full rounded-full bg-forest px-6 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-button transition duration-300 hover:-translate-y-0.5 hover:bg-forest-dark"
              >
                Understood
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
