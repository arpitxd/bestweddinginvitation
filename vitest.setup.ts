import '@testing-library/jest-dom/vitest';
import React from 'react';
import { vi } from 'vitest';

vi.mock('framer-motion', () => {
  const createMotionComponent = (tag: string) => {
    const MotionComponent = React.forwardRef<HTMLElement, Record<string, unknown>>(
      (
        {
          children,
          initial,
          animate,
          exit,
          transition,
          whileHover,
          whileTap,
          whileInView,
          viewport,
          variants,
          custom,
          ...rest
        },
        ref
      ) => {
        void initial;
        void animate;
        void exit;
        void transition;
        void whileHover;
        void whileTap;
        void whileInView;
        void viewport;
        void variants;
        void custom;
        return React.createElement(tag, { ...rest, ref }, children as React.ReactNode);
      }
    );
    MotionComponent.displayName = `Motion(${tag})`;
    return MotionComponent;
  };

  return {
    motion: new Proxy(
      {},
      {
        get: (_target, prop: string) => createMotionComponent(prop),
      }
    ),
    AnimatePresence: ({ children }: { children: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
    useReducedMotion: () => false,
  };
});
