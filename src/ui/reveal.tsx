import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import { useMediaQuery } from "../utils/use-media-query";

/**
 * Scroll reveal baseado em Motion.
 *
 * - <RevealGroup>: substitui o wrapper de uma seção e dispara a animação
 *   uma única vez, quando a seção entra na área visível.
 * - <RevealItem>: elemento que parte de um deslocamento (x, y, scale) e
 *   termina sempre na sua posição original (x: 0, y: 0, scale: 1).
 *
 * Cada RevealItem recebe a direção/intensidade escolhida pelo componente da
 * seção, então o efeito (laterais→centro, centro→laterais, cima→baixo) é
 * definido por seção e não aplicado indiscriminadamente.
 */

// Easing "easeOutQuint": arranque rápido e chegada bem suave.
const EASE = [0.22, 1, 0.36, 1] as const;
const DURATION = 3;

const GROUP_VIEWPORT = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -8% 0px",
} as const;

const SELF_VIEWPORT = {
  once: true,
  amount: 0.25,
  margin: "0px 0px -6% 0px",
} as const;

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
}

export function RevealGroup({ children, className }: RevealGroupProps) {
  const isLarge = useMediaQuery("(min-width: 1024px)");

  const groupVariants: Variants = {
    hidden: { opacity: 0, y: isLarge ? 300 : 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="visible"
      viewport={GROUP_VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

const tags = {
  div: motion.div,
  article: motion.article,
  p: motion.p,
} as const;

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  /** Tag renderizada (mantém a semântica do elemento original). */
  as?: keyof typeof tags;
  /** Deslocamento inicial horizontal em px (negativo = esquerda). */
  x?: number;
  /** Deslocamento inicial vertical em px (negativo = acima). */
  y?: number;
  /** Escala inicial (1 = sem escala). */
  scale?: number;
  /** Atraso em segundos (stagger entre elementos). */
  delay?: number;
  duration?: number;
  /**
   * "group": anima junto com a seção (RevealGroup).
   * "self": anima quando o próprio elemento aparece na tela. Útil em
   * layouts empilhados no mobile, onde parte do conteúdo fica fora da tela
   * quando a seção começa a aparecer.
   */
  trigger?: "group" | "self";
}

export function RevealItem({
  children,
  className,
  as = "div",
  x = 0,
  y = 0,
  scale = 1,
  delay = 0,
  duration = DURATION,
  trigger = "group",
}: RevealItemProps) {
  const reduceMotion = useReducedMotion();
  const Component = tags[as] as unknown as typeof motion.div;

  // prefers-reduced-motion: sem deslocamento nem escala, apenas um fade curto.
  const variants: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.4 } },
      }
    : {
        hidden: { opacity: 0, x, y, scale },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: {
            duration,
            delay,
            ease: EASE,
            // O fade termina antes do movimento, evitando que elementos
            // ainda sobrepostos no início apareçam por cima uns dos outros.
            opacity: { duration: duration * 0.6, delay, ease: "easeOut" },
          },
        },
      };

  const selfTriggered = trigger === "self";

  return (
    <Component
      className={className}
      variants={variants}
      initial={selfTriggered ? "hidden" : undefined}
      whileInView={selfTriggered ? "visible" : undefined}
      viewport={selfTriggered ? SELF_VIEWPORT : undefined}
    >
      {children}
    </Component>
  );
}
