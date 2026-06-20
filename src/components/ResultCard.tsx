"use client";

import { CheckCircle2, ClipboardCheck, Copy, Download, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "./Button";
import { useToast } from "./ToastProvider";
import { copyText, exportResultAsPdf } from "@/lib/calculators";

type ResultCardProps = {
  title: string;
  value: string;
  helper: string;
  copyValue?: string;
  exportValue?: string;
  insight?: string;
  label?: string;
  isReady?: boolean;
  isLoading?: boolean;
  tone?: "teal" | "amber" | "green" | "neutral";
};

const toneClass = {
  teal: "from-sea/24 via-sea/[0.075] to-white/[0.035] border-sea/28",
  amber: "from-ember/22 via-ember/[0.06] to-white/[0.035] border-ember/30",
  green: "from-moss/22 via-moss/[0.06] to-white/[0.035] border-moss/28",
  neutral: "from-white/[0.095] via-white/[0.04] to-white/[0.025] border-white/12"
};

export function ResultCard({
  title,
  value,
  helper,
  copyValue,
  exportValue,
  insight,
  label,
  isReady = Boolean(copyValue || exportValue),
  isLoading = false,
  tone = "teal"
}: ResultCardProps) {
  const [copied, setCopied] = useState(false);
  const { notify } = useToast();

  async function handleCopy() {
    if (!copyValue) return;
    await copyText(copyValue);
    setCopied(true);
    notify("Result copied.", "success");
    window.setTimeout(() => setCopied(false), 1500);
  }

  function handleExport() {
    if (!exportValue) return;
    const exported = exportResultAsPdf(title, exportValue);
    notify(exported ? "PDF exported." : "Allow popups to export PDF.", exported ? "success" : "info");
  }

  return (
    <div className={`result-rise rounded-2xl border bg-gradient-to-br p-4 transition duration-300 hover:-translate-y-0.5 hover:border-white/24 hover:shadow-glow sm:p-5 ${toneClass[tone]}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            {isReady ? (
              <CheckCircle2 aria-hidden className="h-4 w-4 text-moss" />
            ) : (
              <Sparkles aria-hidden className="h-4 w-4 text-mist/42" />
            )}
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mist/56">{title}</p>
          </div>
          {isLoading ? (
            <div className="mt-4 h-9 w-28 animate-pulse rounded-lg bg-white/12" aria-label={`${title} is calculating`} />
          ) : (
            <AnimatedValue value={value} isReady={isReady} />
          )}
          {label ? (
            <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-xs font-semibold text-mist/82">
              <ClipboardCheck aria-hidden className="h-3.5 w-3.5 text-sea" />
              {label}
            </span>
          ) : null}
        </div>
        <div className="flex shrink-0 flex-col gap-2">
          {copyValue ? (
            <Button
              type="button"
              variant="ghost"
              className="min-h-10 px-3"
              onClick={handleCopy}
              aria-label={`Copy ${title}`}
              icon={copied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            >
              {copied ? "Copied" : "Copy"}
            </Button>
          ) : null}
          {exportValue ? (
            <Button
              type="button"
              variant="ghost"
              className="min-h-10 px-3"
              onClick={handleExport}
              aria-label={`Export ${title} as PDF`}
              icon={<Download className="h-4 w-4" />}
            >
              PDF
            </Button>
          ) : null}
        </div>
      </div>
      {isLoading ? (
        <div className="mt-4 space-y-2" aria-hidden>
          <div className="h-3 w-full animate-pulse rounded-full bg-white/10" />
          <div className="h-3 w-3/4 animate-pulse rounded-full bg-white/10" />
        </div>
      ) : (
        <p className="mt-3 text-sm leading-6 text-mist/68">{helper}</p>
      )}
      {insight ? (
        <p className="mt-3 rounded-xl border border-white/10 bg-ink/35 px-3 py-2 text-xs leading-5 text-mist/68">{insight}</p>
      ) : null}
    </div>
  );
}

function AnimatedValue({ value, isReady }: { value: string; isReady: boolean }) {
  const parsed = useMemo(() => parseDisplayNumber(value), [value]);
  const [display, setDisplay] = useState(parsed ? parsed.from : value);

  useEffect(() => {
    if (!parsed || !isReady) {
      setDisplay(value);
      return;
    }

    const target = parsed;
    const duration = 620;
    const start = performance.now();
    let frame = 0;

    function tick(time: number) {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = target.from + (target.to - target.from) * eased;
      setDisplay(`${target.prefix}${next.toFixed(target.decimals)}${target.suffix}`);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isReady, parsed, value]);

  return <p className="mt-3 text-3xl font-bold text-white">{display}</p>;
}

function parseDisplayNumber(value: string) {
  const match = value.match(/^([^0-9-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match || value === "--") return null;
  const numeric = Number(match[2]);
  if (!Number.isFinite(numeric)) return null;

  return {
    prefix: match[1],
    from: 0,
    to: numeric,
    suffix: match[3],
    decimals: match[2].includes(".") ? match[2].split(".")[1].length : 0
  };
}
