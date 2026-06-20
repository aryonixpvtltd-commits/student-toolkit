"use client";

import { useEffect, useRef, useState } from "react";
import { useToast } from "@/components/ToastProvider";

export function usePersistentState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored) {
        setValue(JSON.parse(stored) as T);
      }
    } catch {
      window.localStorage.removeItem(key);
    } finally {
      loaded.current = true;
    }
  }, [key]);

  useEffect(() => {
    if (!loaded.current) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

export function useProcessingSignal(deps: readonly unknown[], enabled = true) {
  const [processing, setProcessing] = useState(false);
  const firstRun = useRef(true);

  useEffect(() => {
    if (!enabled) {
      setProcessing(false);
      return;
    }
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }

    setProcessing(true);
    const timer = window.setTimeout(() => setProcessing(false), 260);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return processing;
}

export function useCalculatorShortcuts(sectionId: string, reset: () => void) {
  const { notify } = useToast();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const section = document.getElementById(sectionId);
      if (!section || !section.contains(document.activeElement)) return;

      if (event.key === "Enter") {
        notify("Calculation updated.", "info");
      }

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "r") {
        event.preventDefault();
        reset();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [notify, reset, sectionId]);
}
