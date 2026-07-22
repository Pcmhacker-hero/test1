'use client';

import React, { useState } from 'react';
import { InvestmentItem } from './InvestmentModal';
import {
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  TrendingUp,
  TrendingDown,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
} from 'lucide-react';

interface InvestmentsTableProps {
  investments: InvestmentItem[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  loading: boolean;
  search: string;
  onSearchChange: (value: string) => void;
  selectedType: string;
  onTypeChange: (value: string) => void;
  onPageChange: (page: number) => void;
  onAddClick: () => void;
  onEditClick: (item: InvestmentItem) => void;
  onDeleteClick: (item: InvestmentItem) => void;
}

const TYPES = ['All', 'Mutual Fund', 'Stock', 'Crypto', 'Fixed Deposit', 'Real Estate', 'Bonds', 'Gold/Commodity', 'Other'];

export const InvestmentsTable: React.FC<InvestmentsTableProps> = ({
  investments,
  totalCount,
  currentPage,
  totalPages,
  loading,
  search,
  onSearchChange,
  selectedType,
  onTypeChange,
  onPageChange,
  onAddClick,
  onEditClick,
  onDeleteClick,
}) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(val || 0);
  };

  return (
    <div className="glass-card rounded-2xl border border-gray-800 shadow-2xl overflow-hidden mb-12">
      {/* Table Header / Action Bar */}
      <div className="p-5 border-b border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-900/40">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>Investment Holdings</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-semibold">
              {totalCount} Total
            </span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">Manage, track, and optimize your portfolio assets</p>
        </div>

        {/* Filter Controls & Add Button */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1 sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search investments..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-950/80 border border-gray-700/60 rounded-xl text-white placeholder-gray-500 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
            />
          </div>

          {/* Type Filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <Filter className="w-3.5 h-3.5" />
            </div>
            <select
              value={selectedType}
              onChange={(e) => onTypeChange(e.target.value)}
              className="pl-8 pr-4 py-2 bg-gray-950/80 border border-gray-700/60 rounded-xl text-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
            >
              {TYPES.map((t) => (
                <option key={t} value={t === 'All' ? '' : t} className="bg-gray-900 text-white">
                  {t === 'All' ? 'All Asset Types' : t}
                </option>
              ))}
            </select>
          </div>

          {/* Add Button */}
          <button
            onClick={onAddClick}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Holding</span>
          </button>
        </div>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="bg-gray-950/70 text-xs uppercase font-semibold text-gray-400 border-b border-gray-800">
            <tr>
              <th className="px-6 py-3.5">Investment Name</th>
              <th className="px-6 py-3.5">Type</th>
              <th className="px-6 py-3.5 text-right">Invested Amount</th>
              <th className="px-6 py-3.5 text-right">Current Valuation</th>
              <th className="px-6 py-3.5 text-right">Profit / Loss</th>
              <th className="px-6 py-3.5">Purchase Date</th>
              <th className="px-6 py-3.5 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/60">
            {loading ? (
              [1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={7} className="px-6 py-4">
                    <div className="h-4 bg-gray-800 rounded w-full" />
                  </td>
                </tr>
              ))
            ) : investments.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                  No investment holdings found matching criteria.
                </td>
              </tr>
            ) : (
              investments.map((item) => {
                const profit = Number(item.currentValue || 0) - Number(item.investedAmount || 0);
                const isGain = profit >= 0;
                const profitPct =
                  Number(item.investedAmount) > 0
                    ? ((profit / Number(item.investedAmount)) * 100).toFixed(2)
                    : '0';

                return (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-800/40 transition-colors group"
                  >
                    <td className="px-6 py-4 font-semibold text-white">{item.investmentName}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-800 border border-gray-700 text-gray-300">
                        {item.investmentType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-gray-200">
                      {formatCurrency(Number(item.investedAmount))}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-white">
                      {formatCurrency(Number(item.currentValue))}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div
                        className={`inline-flex items-center gap-1 font-semibold text-xs px-2.5 py-1 rounded-lg ${
                          isGain
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}
                      >
                        {isGain ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                        <span>
                          {isGain ? '+' : ''}
                          {formatCurrency(profit)} ({profitPct}%)
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-400">{item.purchaseDate}</td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => onEditClick(item)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDeleteClick(item)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-gray-800 bg-gray-900/30 flex items-center justify-between">
          <span className="text-xs text-gray-400">
            Page <span className="font-semibold text-white">{currentPage}</span> of{' '}
            <span className="font-semibold text-white">{totalPages}</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              className="p-1.5 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              className="p-1.5 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
