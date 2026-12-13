import { useEffect, useState } from "react";
import { ShimmerLoader } from "@/components/ui/shimmer-loader";

const LOAD_DURATION = 2400;
const FADE_DURATION = 250;

export function AppBootLoader({ onDone }: { onDone: () => void }) {
  const [shimmerDone, setShimmerDone] = useState(false);
  const [pageReady, setPageReady] = useState(false);

  useEffect(() => {
    document.getElementById("boot-preloader")?.remove();

    let cancelled = false;
    const waitForLoad =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener("load", () => resolve(), { once: true });
          });

    Promise.all([waitForLoad, document.fonts?.ready ?? Promise.resolve()]).then(
      () => {
        if (!cancelled) setPageReady(true);
      },
    );

    return () => {
      cancelled = true;
    };
  }, []);

  const exiting = shimmerDone && pageReady;

  useEffect(() => {
    if (!exiting) return;
    const timer = window.setTimeout(onDone, FADE_DURATION);
    return () => window.clearTimeout(timer);
  }, [exiting, onDone]);

  return (
    <div
      className={`fixed inset-0 z-9999 flex items-center justify-center bg-background px-4 transition-opacity duration-250 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div
        role="status"
        aria-live="polite"
        className="flex items-center justify-center"
      >
        <span className="sr-only">Thinking…</span>
        <ShimmerLoader
          labels={[
            "Thinking…",
            "Analyzing…",
            "Reasoning…",
            "Synthesizing…",
            "Almost ready…",
          ]}
          icons={["✦", "◆", "✶", "❋", "✸"]}
          duration={LOAD_DURATION}
          tokenTarget={0.8}
          showPercent
          fontSize={14}
          paddingY={4}
          cellPadding={2}
          onComplete={() => setShimmerDone(true)}
        />
      </div>
    </div>
  );
}
