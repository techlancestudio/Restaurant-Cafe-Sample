"use client";

import type React from "react";
import { motion, type MotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealProps = MotionProps & {
  className?: string;
  children: React.ReactNode;
  delay?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, ease: [0.21, 0.61, 0.35, 1], delay }}
      viewport={{ once: true, amount: 0.25 }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

