"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ToastContainer() {
  const toasts = useDemoStore((s) => s.toasts);
  const dismissToast = useDemoStore((s) => s.dismissToast);

  const iconMap = {
    success: <CheckCircle2 className="h-4 w-4 text-teal shrink-0" />,
    info: <Info className="h-4 w-4 text-ink shrink-0" />,
    warning: <AlertTriangle className="h-4 w-4 text-warning shrink-0" />,
    error: <XCircle className="h-4 w-4 text-danger shrink-0" />,
  };

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-[380px] w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 32, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 460, damping: 32 }}
            className={cn(
              "pointer-events-auto flex items-center gap-3 rounded-[10px] border bg-surface px-3.5 py-2.5 shadow-[var(--shadow-warm-lg)]",
              t.variant === "success" && "border-teal/30",
              t.variant === "info" && "border-border-strong",
              t.variant === "warning" && "border-warning/30",
              t.variant === "error" && "border-danger/30"
            )}
          >
            <div>{iconMap[t.variant]}</div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-ink truncate">
                {t.title}
              </p>
              {t.description && (
                <p className="text-[11.5px] text-muted truncate">
                  {t.description}
                </p>
              )}
            </div>
            {t.actionLabel && t.onAction && (
              <button
                type="button"
                onClick={() => {
                  t.onAction?.();
                  dismissToast(t.id);
                }}
                className="shrink-0 rounded-[6px] border border-border-strong bg-surface-tint px-2.5 py-1 text-[11px] font-semibold text-ink transition-colors hover:bg-ink hover:text-canvas hover:border-ink cursor-pointer"
              >
                {t.actionLabel}
              </button>
            )}
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => dismissToast(t.id)}
              className="rounded-md p-1 text-muted hover:bg-surface-tint hover:text-ink cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
