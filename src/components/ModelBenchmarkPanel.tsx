import { useState } from 'react';
import { BarChart3, ChevronDown, ChevronUp, Download } from 'lucide-react';
import { formatMlFeatureName, getMlBenchmarks } from '../utils/mlInference';
import { CyberPanel } from './CyberPanel';

interface ModelBenchmarkPanelProps {
  mode: 'url' | 'message';
}

function formatPct(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export function ModelBenchmarkPanel({ mode }: ModelBenchmarkPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const benchmarks = getMlBenchmarks();
  const data = mode === 'url' ? benchmarks.url : benchmarks.message;
  const lr = data.logisticRegression;
  const base = data.baselineRuleEngine;

  const modelTitle =
    mode === 'url'
      ? 'URL Lexical Classifier Evaluation'
      : 'Message TF-IDF Classifier Evaluation';

  const modelBadge =
    mode === 'url'
      ? '20 Lexical Features · L2 Logistic Regression'
      : `${data.vocabSize ?? 120} N-Grams + 5 Structural Features · L2 Logistic Regression`;

  const metricRows = [
    { label: 'Accuracy', baseVal: formatPct(base.accuracy), lrVal: formatPct(lr.accuracy) },
    { label: 'Precision', baseVal: formatPct(base.precision), lrVal: formatPct(lr.precision) },
    { label: 'Recall (TPR)', baseVal: formatPct(base.recall), lrVal: formatPct(lr.recall) },
    { label: 'F1-Score', baseVal: formatPct(base.f1Score), lrVal: formatPct(lr.f1Score) },
    {
      label: 'False Positive Rate',
      baseVal: formatPct(base.falsePositiveRate),
      lrVal: formatPct(lr.falsePositiveRate),
    },
    { label: 'ROC-AUC', baseVal: base.rocAuc.toFixed(3), lrVal: lr.rocAuc.toFixed(3) },
  ];

  return (
    <CyberPanel tag="Model Evaluation" coord={`Holdout N=${data.testSize}`}>
      <div className="space-y-4">
        {/* Header / Collapsed Summary Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-700 dark:text-[#00F0FF]">
              <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{modelBadge}</span>
            </div>
            <h2 className="text-base sm:text-lg font-display font-bold tracking-wide text-slate-900 dark:text-white">
              {modelTitle}
            </h2>
            <p className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
              Dataset: {data.datasetSize} labeled samples ({data.trainSize} train / {data.testSize}{' '}
              holdout) · Holdout F1: {formatPct(lr.f1Score)} · ROC-AUC: {lr.rocAuc.toFixed(3)} ·{' '}
              5-Fold CV F1: {formatPct(data.crossVal5FoldF1)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="/cybersafe_datasets.xlsx"
              download="cybersafe_datasets.xlsx"
              className="cyber-clip-sm inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-emerald-500/50 dark:border-emerald-400/50 bg-emerald-50/80 dark:bg-emerald-500/10 hover:border-emerald-600 dark:hover:border-emerald-300 text-xs font-mono font-semibold text-emerald-900 dark:text-emerald-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download Excel (.xlsx)</span>
            </a>

            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
              className="cyber-clip-sm inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-300 dark:border-[#00F0FF]/45 bg-slate-50 dark:bg-[#0A0A12] hover:border-cyan-600 dark:hover:border-[#FCEE0A] text-xs font-mono font-semibold text-slate-800 dark:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
            >
              <span>{expanded ? 'Hide Benchmark Details' : 'View Holdout Benchmark'}</span>
              {expanded ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="pt-4 border-t border-slate-200 dark:border-[#00F0FF]/20 space-y-6">
            {/* Dataset Split Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3">
                <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                  Labeled Corpus
                </div>
                <div className="text-lg font-display font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-0.5">
                  {data.datasetSize}
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {data.positiveSamples} threat · {data.negativeSamples} safe
                </div>
              </div>

              <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3">
                <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                  5-Fold CV F1
                </div>
                <div className="text-lg font-display font-bold font-mono tabular-nums text-cyan-700 dark:text-[#00F0FF] mt-0.5">
                  {formatPct(data.crossVal5FoldF1)}
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Stratified validation
                </div>
              </div>

              <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3">
                <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                  Holdout ROC-AUC
                </div>
                <div className="text-lg font-display font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-0.5">
                  {lr.rocAuc.toFixed(3)}
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  vs {base.rocAuc.toFixed(3)} rules
                </div>
              </div>

              <div className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50 dark:bg-[#0A0A12] p-3">
                <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                  Holdout FPR
                </div>
                <div className="text-lg font-display font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-0.5">
                  {formatPct(lr.falsePositiveRate)}
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  vs {formatPct(base.falsePositiveRate)} rules
                </div>
              </div>
            </div>

            {/* Baseline vs ML Comparison + Confusion Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50/70 dark:bg-[#0A0A12] p-4 space-y-3 overflow-x-auto">
                <h3 className="text-xs font-display font-bold tracking-wide uppercase text-slate-900 dark:text-[#00F0FF]">
                  Rule Baseline vs Logistic Regression (Holdout Test Set)
                </h3>
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#00F0FF]/25 text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-3 font-medium">Metric</th>
                      <th className="py-2 px-3 font-medium">Rule Baseline</th>
                      <th className="py-2 pl-3 font-medium text-cyan-700 dark:text-[#00F0FF]">
                        Logistic Regression
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 dark:divide-[#00F0FF]/15 tabular-nums">
                    {metricRows.map((row) => (
                      <tr key={row.label}>
                        <td className="py-2 pr-3 text-slate-700 dark:text-slate-200">{row.label}</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">
                          {row.baseVal}
                        </td>
                        <td className="py-2 pl-3 font-bold text-slate-900 dark:text-white">
                          {row.lrVal}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-5 cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/30 bg-slate-50/70 dark:bg-[#0A0A12] p-4 space-y-3">
                <h3 className="text-xs font-display font-bold tracking-wide uppercase text-slate-900 dark:text-[#00F0FF]">
                  Holdout Confusion Matrix (N={data.testSize})
                </h3>
                <div className="grid grid-cols-2 gap-2.5 text-center font-mono">
                  <div className="border border-emerald-500/40 bg-emerald-50/80 dark:bg-emerald-500/10 p-3">
                    <div className="text-[11px] text-emerald-800 dark:text-emerald-300">
                      True Positive (TP)
                    </div>
                    <div className="text-xl font-bold tabular-nums text-slate-900 dark:text-white mt-0.5">
                      {lr.confusionMatrix.tp}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      Caught threats
                    </div>
                  </div>
                  <div className="border border-amber-500/40 bg-amber-50/80 dark:bg-amber-500/10 p-3">
                    <div className="text-[11px] text-amber-800 dark:text-[#FCEE0A]">
                      False Positive (FP)
                    </div>
                    <div className="text-xl font-bold tabular-nums text-slate-900 dark:text-white mt-0.5">
                      {lr.confusionMatrix.fp}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      False alarms
                    </div>
                  </div>
                  <div className="border border-rose-500/40 bg-rose-50/80 dark:bg-[#FF003C]/10 p-3">
                    <div className="text-[11px] text-rose-800 dark:text-[#FF003C]">
                      False Negative (FN)
                    </div>
                    <div className="text-xl font-bold tabular-nums text-slate-900 dark:text-white mt-0.5">
                      {lr.confusionMatrix.fn}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      Missed threats
                    </div>
                  </div>
                  <div className="border border-cyan-500/40 bg-cyan-50/80 dark:bg-[#00F0FF]/10 p-3">
                    <div className="text-[11px] text-cyan-800 dark:text-[#00F0FF]">
                      True Negative (TN)
                    </div>
                    <div className="text-xl font-bold tabular-nums text-slate-900 dark:text-white mt-0.5">
                      {lr.confusionMatrix.tn}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      Verified safe
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Learned Feature Weights */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-display font-bold tracking-wide uppercase text-slate-900 dark:text-[#00F0FF]">
                Top Learned Model Weights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                {data.topFeatures.slice(0, 10).map((item) => {
                  const isRisk = item.weight >= 0;
                  return (
                    <div
                      key={item.feature}
                      className="cyber-clip-sm border border-slate-200 dark:border-[#00F0FF]/25 bg-slate-50 dark:bg-[#0A0A12] px-3 py-2 flex items-center justify-between gap-2 text-xs font-mono"
                    >
                      <span className="truncate text-slate-700 dark:text-slate-200">
                        {formatMlFeatureName(item.feature)}
                      </span>
                      <span
                        className={`shrink-0 font-bold tabular-nums ${
                          isRisk
                            ? 'text-rose-700 dark:text-[#FF003C]'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {isRisk ? '+' : ''}
                        {item.weight.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 leading-relaxed">
              Methodology: {benchmarks.methodology}
            </p>
          </div>
        )}
      </div>
    </CyberPanel>
  );
}
