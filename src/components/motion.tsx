"use client";

import { LazyMotion, MotionConfig, m, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Provider animasi global.
 * - LazyMotion + `m` + fitur yang dimuat async → JavaScript awal jauh lebih kecil;
 *   mesin animasi diunduh setelah halaman tampil.
 * - reducedMotion="user" → animasi gerak otomatis mati jika pengguna
 *   mengaktifkan prefers-reduced-motion.
 */
const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

type Tag = "div" | "li" | "ul" | "ol" | "section" | "article" | "header" | "p" | "figure";

/** Reveal tunggal: fade + naik 20px saat masuk layar. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}) {
  const Comp = m[as];
  return (
    <Comp
      data-reveal
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}
      variants={{
        hidden: itemVariants.hidden,
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay } },
      }}
    >
      {children}
    </Comp>
  );
}

/** Grup dengan stagger 70ms untuk anak-anak <RevealItem>. */
export function RevealGroup({
  children,
  className,
  as = "div",
  stagger = 0.07,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  stagger?: number;
}) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
}) {
  const Comp = m[as];
  return (
    <Comp data-reveal className={className} variants={itemVariants}>
      {children}
    </Comp>
  );
}
