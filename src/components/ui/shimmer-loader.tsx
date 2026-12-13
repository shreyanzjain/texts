'use client';
import { useEffect, useRef, useState } from 'react';

/** Computes the theme-independent shimmer strength for each character cell. */
function computeShimmerIntensities(
  totalWidth: number,
  shimmerPos: number,
  pulse: number
): number[] {
  const shimmerRadius = Math.floor(totalWidth / 2.5);
  const intensities: number[] = [];

  for (let i = 0; i < totalWidth; i++) {
    const dist = Math.abs(i - shimmerPos);
    const shimmer = Math.max(0, 1 - dist / shimmerRadius);
    intensities.push(Math.min(0.85, shimmer * 0.8 + (pulse + 1) * 0.02));
  }

  return intensities;
}

/** Props for the shimmer loader. Sizing defaults to 14px, 4px padding, and 2 blank cells. */
interface ShimmerLoaderProps {
  labels: string[];
  icons: string[];
  duration: number;
  tokenTarget?: number;
  showPercent?: boolean;
  fontSize?: number;
  paddingY?: number;
  cellPadding?: number;
  textClassName?: string;
  onComplete: () => void;
}

/** Renders a theme-aware animated text loader and reports completion. */
export function ShimmerLoader({
  labels,
  icons,
  duration,
  tokenTarget,
  showPercent = true,
  fontSize = 14,
  paddingY = 4,
  cellPadding = 2,
  textClassName = 'text-foreground',
  onComplete,
}: ShimmerLoaderProps) {
  const cellsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const frameRef = useRef(0);
  const rafRef = useRef<number>(0);
  const doneRef = useRef(false);
  const lastFrameTimeRef = useRef(0);

  const [icon, setIcon] = useState(icons[0]);
  const [tokens, setTokens] = useState('0.0');

  const showTokens = tokenTarget !== undefined;

  const percentBudget = showPercent ? ' 100%'.length : 0;
  const longestInner = Math.max(...labels.map((l) => (' ' + l + ' ').length + percentBudget));
  const barWidth = longestInner + cellPadding * 2;

  useEffect(() => {
    const fps = 40;
    const frameMs = 1000 / fps;
    const totalFrames = Math.round(duration / frameMs);
    const sliceFrames = Math.floor(totalFrames / labels.length);
    const shimmerRadius = Math.floor(barWidth / 2.5);
    const shimmerCycleLen = barWidth + shimmerRadius * 2;

    function buildContent(label: string, pct: number): string[] {
      const percentStr = showPercent ? ' ' + pct + '%' : '';
      const rawInner = ' ' + label + percentStr + ' ';
      const inner = rawInner.padEnd(longestInner);
      const padStr = ' '.repeat(cellPadding);
      return (padStr + inner + padStr).split('');
    }

    function draw(ts: number) {
      if (ts - lastFrameTimeRef.current < frameMs - 1) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }
      lastFrameTimeRef.current = ts;

      const f = frameRef.current;
      const progress = Math.min(f / totalFrames, 1);
      const pct = Math.round(progress * 100);
      const shimmerPos = ((f * 1.2) % shimmerCycleLen) - shimmerRadius;
      const pulse = Math.sin(f * 0.18);
      const done = f >= totalFrames;
      const labelIdx = Math.min(Math.floor(f / sliceFrames), labels.length - 1);
      const currentLabel = done ? labels[labels.length - 1] : labels[labelIdx];
      const currentIcon = done ? '⌘' : icons[Math.floor(f / 5) % icons.length];

      setIcon(currentIcon);
      if (showTokens) {
        setTokens((progress * (tokenTarget as number)).toFixed(1));
      }

      const content = buildContent(currentLabel, pct);
      const intensities = computeShimmerIntensities(barWidth, shimmerPos, pulse);

      for (let i = 0; i < barWidth; i++) {
        const cell = cellsRef.current[i];
        if (!cell) continue;
        const percent = Math.round(intensities[i] * 100);
        cell.style.backgroundColor = `color-mix(in oklch, var(--foreground) ${percent}%, var(--background))`;
        const ch = content[i] ?? ' ';
        if (cell.textContent !== ch) cell.textContent = ch;
      }

      frameRef.current = f + 1;
      if (!done) {
        rafRef.current = requestAnimationFrame(draw);
      } else if (!doneRef.current) {
        doneRef.current = true;
        onComplete();
      }
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className='inline-flex items-center gap-2' style={{ fontSize }}>
      <span className='leading-none text-foreground' style={{ fontSize: fontSize * 1.15 }}>
        {icon}
      </span>

      <div className='inline-flex font-mono leading-none whitespace-pre' style={{ fontSize }}>
        {Array.from({ length: barWidth }).map((_, i) => (
          <span
            key={i}
            ref={(el) => {
              cellsRef.current[i] = el;
            }}
            className={`inline-block whitespace-pre ${textClassName}`}
            style={{ padding: `${paddingY}px 0` }}
          >
            {' '}
          </span>
        ))}
      </div>

      {showTokens && (
        <span className='text-muted-foreground tabular-nums' style={{ fontSize: fontSize * 0.85 }}>
          {tokens}k
        </span>
      )}
    </div>
  );
}
