'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { fadeUp, viewport } from '@/lib/animations';

interface FadeUpProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
}

export default function FadeUp({ children, delay = 0, className = '', ...rest }: FadeUpProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={fadeUp}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
