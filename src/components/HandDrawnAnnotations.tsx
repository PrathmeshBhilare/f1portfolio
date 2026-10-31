'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AnnotationProps {
  className?: string;
  color?: string; // defaults to periwinkle #7D84EF
  animate?: boolean;
}

// 1. Organic curved arrow pointing down (for scroll cues or pointing down to content)
export function CurvedArrowDown({ className = '', color = '#7D84EF' }: AnnotationProps) {
  return (
    <svg
      viewBox="0 0 64 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M28 4C29 18 38 32 36 48C34.5 60 22 66 18 72M18 72L12 60M18 72L28 66"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

// 2. Organic curved arrow pointing right/down towards a button or word
export function CurvedArrowRight({ className = '', color = '#7D84EF' }: AnnotationProps) {
  return (
    <svg
      viewBox="0 0 80 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M6 32C22 10 48 8 68 24M68 24L56 18M68 24L62 34"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

// 3. Graceful loop arrow
export function CurvedLoopArrow({ className = '', color = '#7D84EF' }: AnnotationProps) {
  return (
    <svg
      viewBox="0 0 90 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M12 50C8 28 28 10 46 12C64 14 74 34 60 52C48 66 22 56 32 38C40 24 64 22 80 34M80 34L72 26M80 34L76 42"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

// 4. Imperfect hand-drawn circle / lasso mark to surround words or badges
export function HandDrawnCircle({ className = '', color = '#7D84EF' }: AnnotationProps) {
  return (
    <svg
      viewBox="0 0 160 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M24 38C16 26 28 14 62 10C108 5 146 12 152 28C158 44 130 58 84 62C38 66 12 56 16 38C18 30 32 24 54 22"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

// 5. Hand-drawn wavy underline
export function HandDrawnUnderline({ className = '', color = '#7D84EF' }: AnnotationProps) {
  return (
    <svg
      viewBox="0 0 240 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M4 14C34 6 62 18 92 12C122 6 150 18 180 12C200 8 220 14 236 10"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

// 6. Double hand-drawn underline
export function DoubleUnderline({ className = '', color = '#E2455F' }: AnnotationProps) {
  return (
    <svg
      viewBox="0 0 200 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M4 8C48 4 104 10 196 6"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M16 16C58 12 118 18 186 14"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

// 7. Small hand-drawn sparkle / 4-point sketch star
export function SketchStar({ className = '', color = '#7D84EF' }: AnnotationProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M16 2C16.5 9 19 14 28 16C19 18 16.5 23 16 30C15.5 23 13 18 4 16C13 14 15.5 9 16 2Z"
        fill={color}
        initial={{ scale: 0, rotate: -30 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

// 8. 5-point sketch asterisk/doodle
export function SketchAsterisk({ className = '', color = '#7D84EF' }: AnnotationProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M14 4V24M4 14H24M7 7L21 21M7 21L21 7"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, scale: 0.5 }}
        whileInView={{ pathLength: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
    </svg>
  );
}

// 9. Hand-drawn scribble accent
export function HandDrawnScribble({ className = '', color = '#7D84EF' }: AnnotationProps) {
  return (
    <svg
      viewBox="0 0 80 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M4 14C16 6 22 16 34 8C46 16 52 6 64 14C70 8 76 12 78 10"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      />
    </svg>
  );
}

