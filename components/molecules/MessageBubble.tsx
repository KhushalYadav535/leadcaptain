"use client";

import { motion } from "framer-motion";
import { Check, CheckCheck, Sparkles } from "lucide-react";
import { type LeadMessage } from "@/lib/types";
import { formatShortTime, cn } from "@/lib/utils";

export function MessageBubble({ message }: { message: LeadMessage }) {
  const isLead = message.sender === "lead";
  const isAi = message.sender === "ai";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex w-full", isLead ? "justify-start" : "justify-end")}
    >
      <div
        className={cn(
          "max-w-[82%] rounded-[14px] px-3.5 py-2.5 text-[13.5px] leading-relaxed shadow-[var(--shadow-warm-sm)]",
          isLead
            ? "rounded-tl-[4px] bg-surface border border-border text-ink"
            : "rounded-tr-[4px] bg-whatsapp-bubble border border-teal/15 text-ink"
        )}
      >
        {isAi && (
          <div className="mb-1 inline-flex items-center gap-1 rounded-full bg-surface/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal">
            <Sparkles className="h-2.5 w-2.5" />
            AI Auto-Reply
          </div>
        )}
        <p className="whitespace-pre-wrap">{message.text}</p>
        <div
          className={cn(
            "mt-1 flex items-center gap-1 text-[10px] text-muted",
            isLead ? "justify-start" : "justify-end"
          )}
        >
          <span className="tabular">{formatShortTime(message.timestamp)}</span>
          {!isLead &&
            (message.status === "read" ? (
              <CheckCheck className="h-3.5 w-3.5 text-teal" />
            ) : (
              <Check className="h-3 w-3 text-muted" />
            ))}
        </div>
      </div>
    </motion.div>
  );
}
