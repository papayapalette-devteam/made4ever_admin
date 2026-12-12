import React from "react";
import { motion } from "framer-motion";

/**
 * CurtainReveal:
 * Slides open a decorative curtain veil when the element enters the viewport,
 * revealing the content beneath with smooth editorial timing.
 */
export default function CurtainReveal({
  children,
  direction = "left",
  curtainColor = "var(--color-primary)",
  accentColor = "var(--color-secondary)",
  delay = 0,
  className = "",
}) {
  const isSplit = direction === "split";

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, delay: delay + 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>

      {isSplit ? (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ x: "0%" }}
            whileInView={{ x: "-102%" }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay, ease: [0.77, 0, 0.175, 1] }}
            style={{ backgroundColor: curtainColor }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-20 border-r-2 border-[var(--color-secondary)]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ x: "0%" }}
            whileInView={{ x: "102%" }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay, ease: [0.77, 0, 0.175, 1] }}
            style={{ backgroundColor: curtainColor }}
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-20 border-l-2 border-[var(--color-secondary)]"
          />
        </>
      ) : (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 1 }}
            whileInView={{ scaleX: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay, ease: [0.77, 0, 0.175, 1] }}
            style={{
              backgroundColor: curtainColor,
              transformOrigin: direction === "right" ? "left" : "right",
            }}
            className="pointer-events-none absolute inset-0 z-20"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 1 }}
            whileInView={{ scaleX: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: delay + 0.08, ease: [0.77, 0, 0.175, 1] }}
            style={{
              backgroundColor: accentColor,
              transformOrigin: direction === "right" ? "left" : "right",
            }}
            className="pointer-events-none absolute inset-0 z-10 opacity-80"
          />
        </>
      )}
    </div>
  );
}
