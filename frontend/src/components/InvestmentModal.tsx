'use client';

import React, { useState, useEffect } from 'react';
import { X, DollarSign, Calendar, Tag, FileText } from 'lucide-react';

export interface InvestmentItem {
  id?: string;
  investmentName: string;
  investmentType: string;
  investedAmount: number;
  currentValue: number;
  purchaseDate: string;
}

interface InvestmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: InvestmentItem) => Promise<void>;
  initialData?: InvestmentItem | null;
}

const INVESTMENT_TYPES = [
  'Mutual Fund',
  'Stock',
  'Crypto',
  'Fixed Deposit',
  'Real Estate',
  'Bonds',
  'Gold/Commodity',
  'Other',
];

export const InvestmentModal: React.FC<InvestmentModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}) => {
  const [formData, setFormData] = useState<InvestmentItem>({
    investmentName: '',
    investmentType: 'Mutual Fund',
    investedAmount: 0,
    currentValue: 0,
    purchaseDate: new Date().toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        id: initialData.id,
        investmentName: initialData.investmentName || '',
        investmentType: initialData.investmentType || 'Mutual Fund',
        investedAmount: Number(initialData.investedAmount) || 0,
        currentValue: Number(initialData.currentValue) || 0,
        purchaseDate: initialData.purchaseDate || new Date().toISOString().split('T')[0],
      });
    } else {
      setFormData({
        investmentName: '',
        investmentType: 'Mutual Fund',
        investedAmount: 0,
        currentValue: 0,
        purchaseDate: new Date().toISOString().split('T')[0],
      });
    }
    setError('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.investmentName.trim()) {
      setError('Please enter investment name');
      return;
    }
    if (formData.investedAmount < 0 || formData.currentValue < 0) {
      setError('Amounts cannot be negative');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await onSave({
        ...formData,
        investedAmount: Number(formData.investedAmount),
        currentValue: Number(formData.currentValue),
      });
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save investment holding');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="glass-modal w-full max-w-lg rounded-2xl border border-gray-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-gray-900/50">
          <h3 className="text-lg font-bold text-white">
            {initialData ? 'Edit Investment Holding' : 'Add New Investment'}
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl">
              {error}
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
              Investment Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <FileText className="w-4 h-4" />
              </div>
              <input
                type="text"
                required
                placeholder="e.g. HDFC Flexi Cap Fund"
                value={formData.investmentName}
                onChange={(e) => setFormData({ ...formData, investmentName: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-950/80 border border-gray-700/70 rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Type */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
              Investment Type
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Tag className="w-4 h-4" />
              </div>
              <select
                value={formData.investmentType}
                onChange={(e) => setFormData({ ...formData, investmentType: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-950/80 border border-gray-700/70 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              >
                {INVESTMENT_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-gray-900 text-white">
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Amounts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                Invested Amount ($)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <DollarSign className="w-4 h-4" />
                </div>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  placeholder="10000"
                  value={formData.investedAmount}
                  onChange={(e) =>
                    setFormData({ ...formData, investedAmount: parseFloat(e.target.value) || 0 })
                  }
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-950/80 border border-gray-700/70 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                Current Value ($)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <DollarSign className="w-4 h-4" />
                </div>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  placeholder="12500"
                  value={formData.currentValue}
                  onChange={(e) =>
                    setFormData({ ...formData, currentValue: parseFloat(e.target.value) || 0 })
                  }
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-950/80 border border-gray-700/70 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
              Purchase Date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Calendar className="w-4 h-4" />
              </div>
              <input
                type="date"
                required
                value={formData.purchaseDate}
                onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-950/80 border border-gray-700/70 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white rounded-xl transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-500/20 disabled:opacity-50 transition-all"
            >
              {loading ? 'Saving...' : initialData ? 'Update Investment' : 'Create Investment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
