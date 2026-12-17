"use client";

import posthog from "posthog-js";
import { useEffect } from "react";

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    });
  }, []);
  return <>{children}</>;
}

export function track(event: string, props?: Record<string, unknown>) {
  posthog.capture(event, props);
}
