import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";

/**
 * FlipCard:
 * 3D interactive flip card that reveals deeper insight on hover or click.
 */
export default function FlipCard({
  icon: Icon,
  badge,
  title,
  frontText,
  backTitle,
  backText,
  index = 0,
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="perspective-1200 h-64 cursor-pointer"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((prev) => !prev)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="preserve-3d relative h-full w-full"
      >
        {/* Front Face */}
        <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-soft)] text-[var(--color-primary)]">
                {Icon && <Icon className="h-5 w-5" />}
              </div>
              {badge && (
                <span className="rounded-full bg-[var(--bg-warm)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                  {badge}
                </span>
              )}
            </div>
            <h3 className="text-2xl font-semibold text-[var(--text-heading)] leading-snug">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
              {frontText}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-secondary)]">
            <RotateCw className="h-3.5 w-3.5" />
            <span>Hover or tap to flip</span>
          </div>
        </div>

        {/* Back Face */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-primary)] bg-gradient-to-br from-[var(--color-primary)] to-[#6f1122] p-6 text-white shadow-[var(--shadow-elevated)]">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wider uppercase text-[var(--color-secondary-soft)]">
              {backTitle || "Meet.Made4Ever Insight"}
            </span>
            <p className="mt-4 text-base leading-relaxed text-white/95">
              {backText}
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-white/20 pt-3 text-xs text-white/80">
            <span>Online Webinar Advantage</span>
            <RotateCw className="h-3.5 w-3.5" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
