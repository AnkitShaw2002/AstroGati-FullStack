"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Toaster } from "sonner";

export default function ThemeToaster() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  return (
    <Toaster
      position="top-right"
      theme={mounted && resolvedTheme === "light" ? "light" : "dark"}
      richColors
      duration={3000}
    />
  );
}
