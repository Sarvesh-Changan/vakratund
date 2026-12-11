"use client";

import dynamic from "next/dynamic";
import { useReportWebVitals } from "next/web-vitals";

const SpeedInsights = dynamic(
  () => import("@vercel/speed-insights/next").then((module) => module.SpeedInsights),
  { ssr: false },
);

function DevelopmentVitals() {
  useReportWebVitals((metric) => {
    if (metric.name === "LCP" || metric.name === "INP" || metric.name === "CLS") {
      console.info("[web-vitals]", {
        route: window.location.pathname,
        name: metric.name,
        value: metric.value,
        id: metric.id,
      });
    }
  });
  return null;
}

export function WebVitals() {
  const development = process.env.NODE_ENV === "development";
  const speedInsightsEnabled = process.env.NEXT_PUBLIC_SPEED_INSIGHTS === "true";

  return (
    <>
      {development ? <DevelopmentVitals /> : null}
      {speedInsightsEnabled ? <SpeedInsights /> : null}
    </>
  );
}
