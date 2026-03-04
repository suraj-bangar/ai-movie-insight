"use client";

import { useEffect, useState } from "react";
import type { SentimentResult } from "@/types";

interface SentimentCardProps {
  sentiment: SentimentResult;
}

const classificationConfig = {
  positive: {
    label: "Positive",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.1)",
    border: "rgba(34,197,94,0.25)",
    emoji: "🟢",
    barColor: "from-green-500 to-emerald-400",
  },
  mixed: {
    label: "Mixed",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.25)",
    emoji: "🟡",
    barColor: "from-yellow-500 to-amber-400",
  },
  negative: {
    label: "Negative",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.1)",
    border: "rgba(239,68,68,0.25)",
    emoji: "🔴",
    barColor: "from-red-500 to-rose-400",
  },
};

export default function SentimentCard({ sentiment }: SentimentCardProps) {
  const [barWidth, setBarWidth] = useState(0);
 const key =
  (sentiment?.classification?.toLowerCase() as keyof typeof classificationConfig) ||
  "mixed";

const config = classificationConfig[key];

  // Animate bar on mount
  useEffect(() => {
    const timer = setTimeout(() => setBarWidth(sentiment.score), 300);
    return () => clearTimeout(timer);
  }, [sentiment.score]);

  return (
    <div
      className="glass-card p-6 animate-fade-in-up animation-delay-400"
      style={{ borderColor: config.border }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: config.bg, border: `1px solid ${config.border}` }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: config.color }}>
              <path
                fillRule="evenodd"
                d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h3 className="font-bold text-white text-lg">AI Sentiment Analysis</h3>
        </div>

        {/* Classification Badge */}
        <div
          className="px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5"
          style={{ background: config.bg, color: config.color, border: `1px solid ${config.border}` }}
        >
          <span>{config.emoji}</span>
          {config.label}
        </div>
      </div>

      {/* Score Bar */}
      <div className="mb-5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-400 text-sm">Sentiment Score</span>
          <span className="font-bold text-white text-lg">{sentiment.score}/100</span>
        </div>
        <div className="h-3 bg-[#1a1a2e] rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${config.barColor} sentiment-bar-fill`}
            style={{ width: `${barWidth}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs text-gray-600">Negative</span>
          <span className="text-xs text-gray-600">Positive</span>
        </div>
      </div>

      {/* AI Summary */}
      <div className="mb-5 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
        <p className="text-gray-300 text-sm leading-relaxed">{sentiment.summary}</p>
      </div>

      {/* Highlights */}
      {sentiment.highlights && sentiment.highlights.length > 0 && (
        <div className="mb-5">
          <h4 className="text-gray-400 text-xs uppercase tracking-wider mb-3 font-semibold">
            Key Insights
          </h4>
          <ul className="space-y-2">
            {sentiment.highlights.map((highlight, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <span style={{ color: config.color }} className="mt-0.5 shrink-0">
                  ✦
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Audience Quote */}
      {sentiment.audienceQuote && (
        <div
          className="p-4 rounded-xl italic text-gray-400 text-sm"
          style={{ background: config.bg, borderLeft: `3px solid ${config.color}` }}
        >
          <span className="text-2xl leading-none mr-1" style={{ color: config.color }}>
            "
          </span>
          {sentiment.audienceQuote}
          <span className="text-2xl leading-none ml-1" style={{ color: config.color }}>
            "
          </span>
        </div>
      )}
    </div>
  );
}
