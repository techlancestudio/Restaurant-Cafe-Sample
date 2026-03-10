"use client";

import type React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  children: React.ReactNode;
};

export function GlassCard({ className, children }: Props) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-surface ring-1 ring-stroke backdrop-blur-xl",
        "shadow-[0_18px_50px_-30px_rgba(0,0,0,0.85)]",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          "bg-[radial-gradient(900px_circle_at_30%_15%,rgba(216,177,106,0.20),transparent_35%),radial-gradient(700px_circle_at_75%_65%,rgba(242,217,164,0.16),transparent_40%)]",
        )}
      />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

