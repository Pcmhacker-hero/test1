'use client';

import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, Wallet, PieChart } from 'lucide-react';

interface PortfolioSummary {
  totalInvested: number;
  currentValue: number;
  profit: number;
  profitPercentage: number;
  totalHoldings?: number;
}

interface SummaryCardsProps {
  summary: PortfolioSummary | null;
  loading: boolean;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ summary, loading }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(val || 0);
  };

  const isProfit = (summary?.profit || 0) >= 0;

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card p-6 rounded-2xl animate-pulse h-32" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {/* Total Invested Card */}
      <div className="glass-card p-5 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all shadow-xl relative overflow-hidden group">
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Total Invested</span>
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
            <Wallet className="w-5 h-5" />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold text-white">
          {formatCurrency(summary?.totalInvested || 0)}
        </div>
        <div className="mt-2 text-xs text-gray-400 flex items-center gap-1">
          <PieChart className="w-3.5 h-3.5 text-blue-400" />
          <span>Across {summary?.totalHoldings || 0} investments</span>
        </div>
      </div>

      {/* Current Portfolio Value Card */}
      <div className="glass-card p-5 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all shadow-xl relative overflow-hidden group">
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all" />
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Current Valuation</span>
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold text-white">
          {formatCurrency(summary?.currentValue || 0)}
        </div>
        <div className="mt-2 text-xs text-gray-400">Real-time asset value</div>
      </div>

      {/* Net Profit / Loss Card */}
      <div className="glass-card p-5 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all shadow-xl relative overflow-hidden group">
        <div
          className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-2xl transition-all ${
            isProfit ? 'bg-emerald-500/10 group-hover:bg-emerald-500/20' : 'bg-rose-500/10 group-hover:bg-rose-500/20'
          }`}
        />
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Total Profit / Loss</span>
          <div
            className={`p-2.5 rounded-xl ${
              isProfit ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
            }`}
          >
            {isProfit ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
          </div>
        </div>
        <div
          className={`text-2xl sm:text-3xl font-extrabold ${
            isProfit ? 'text-emerald-400' : 'text-rose-400'
          }`}
        >
          {isProfit ? '+' : ''}
          {formatCurrency(summary?.profit || 0)}
        </div>
        <div className="mt-2 text-xs text-gray-400">Absolute financial return</div>
      </div>

      {/* Return Rate % Card */}
      <div className="glass-card p-5 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all shadow-xl relative overflow-hidden group">
        <div
          className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-2xl transition-all ${
            isProfit ? 'bg-emerald-500/10 group-hover:bg-emerald-500/20' : 'bg-rose-500/10 group-hover:bg-rose-500/20'
          }`}
        />
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Profit Percentage</span>
          <div
            className={`p-2.5 rounded-xl ${
              isProfit ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
            }`}
          >
            {isProfit ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
          </div>
        </div>
        <div
          className={`text-2xl sm:text-3xl font-extrabold ${
            isProfit ? 'text-emerald-400' : 'text-rose-400'
          }`}
        >
          {isProfit ? '+' : ''}
          {summary?.profitPercentage || 0}%
        </div>
        <div className="mt-2 text-xs text-gray-400">Overall ROI percentage</div>
      </div>
    </div>
  );
};
