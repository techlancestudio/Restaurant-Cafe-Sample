"use client";

import type React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type Props = {
  href?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
};

export function Button({
  href,
  onClick,
  children,
  className,
  variant = "primary",
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-wide transition will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-gradient-to-b from-gold/95 to-gold/70 text-espresso shadow-[0_12px_30px_-18px_rgba(216,177,106,0.9)] hover:shadow-[0_18px_42px_-18px_rgba(216,177,106,0.95)]",
    secondary:
      "bg-surface-strong text-cream ring-1 ring-stroke backdrop-blur-xl hover:bg-surface-strong/90 hover:ring-stroke-strong",
    ghost:
      "text-cream/90 hover:text-cream hover:bg-white/5 ring-1 ring-transparent hover:ring-white/10",
  };

  const content = (
    <motion.span
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 500, damping: 35 }}
      className={cn(base, variants[variant], className)}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className="inline-flex">
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-flex">
      {content}
    </button>
  );
}

