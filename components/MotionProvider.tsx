"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Visitors who ask their device for less motion get no sliding or zooming.
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
