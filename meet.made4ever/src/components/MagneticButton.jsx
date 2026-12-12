import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Link } from "react-router-dom";

export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  strength = 0.28,
  disabled = false,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses = {
    primary:
      "bg-[var(--color-primary)] text-[var(--text-on-primary)] hover:bg-[var(--color-primary-hover)] shadow-[var(--shadow-card)]",
    outline:
      "bg-[var(--bg-surface)] text-[var(--color-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-soft)]",
    gold:
      "bg-[var(--color-secondary)] text-white hover:brightness-95 shadow-[var(--shadow-card)]",
  };

  const baseClass = `relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer select-none ${
    variantClasses[variant] || variantClasses.primary
  } ${className}`;

  const content = (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      className="inline-block"
    >
      {to ? (
        <Link to={to} className={baseClass}>
          {children}
        </Link>
      ) : href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={baseClass}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={`${baseClass} disabled:opacity-60 disabled:cursor-not-allowed`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
}
