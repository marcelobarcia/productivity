"use client";

import { useEffect, useRef, useState } from "react";

export const useInactivityDetector = (enabled: boolean, thresholdMs = 300000) => {
  const [inactive, setInactive] = useState(false);
  const timeoutRef = useRef<number>();

  useEffect(() => {
    if (!enabled) return;

    const refresh = () => {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setInactive(true), thresholdMs);
      setInactive(false);
    };

    refresh();
    ["mousemove", "keydown", "click"].forEach((event) => window.addEventListener(event, refresh));

    return () => {
      window.clearTimeout(timeoutRef.current);
      ["mousemove", "keydown", "click"].forEach((event) => window.removeEventListener(event, refresh));
    };
  }, [enabled, thresholdMs]);

  return { inactive, resolveInactivity: () => setInactive(false) };
};
