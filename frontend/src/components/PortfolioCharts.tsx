'use client';

import React from 'react';
import {
  PieChart as RePieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';

interface CategoryData {
  type: string;
  investedAmount: number;
  currentValue: number;
  profit: number;
  count: number;
}

interface PortfolioChartsProps {
  categories: CategoryData[] | undefined;
  loading: boolean;
}

const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4', '#6366f1'];

export const PortfolioCharts: React.FC<PortfolioChartsProps> = ({ categories, loading }) => {
  if (loading || !categories || categories.length === 0) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-6 rounded-2xl h-80 flex items-center justify-center text-gray-500">
          No investment data available for charts
        </div>
        <div className="glass-card p-6 rounded-2xl h-80 flex items-center justify-center text-gray-500">
          No investment data available for charts
        </div>
      </div>
    );
  }

  const formatCurrency = (value: number) => `$${value.toLocaleString()}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Donut Chart: Asset Allocation by Type */}
      <div className="glass-card p-6 rounded-2xl border border-gray-800 shadow-xl">
        <h3 className="text-base font-bold text-gray-100 mb-4 flex items-center justify-between">
          <span>Asset Allocation by Category</span>
          <span className="text-xs text-gray-400 font-normal">By Valuation</span>
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RePieChart>
              <Pie
                data={categories}
                dataKey="currentValue"
                nameKey="type"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
              >
                {categories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  backgroundColor: '#111827',
                  borderColor: '#374151',
                  borderRadius: '12px',
                  color: '#fff',
                }}
              />
              <Legend
                formatter={(value) => <span className="text-xs text-gray-300">{value}</span>}
              />
            </RePieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart: Invested vs Current Valuation */}
      <div className="glass-card p-6 rounded-2xl border border-gray-800 shadow-xl">
        <h3 className="text-base font-bold text-gray-100 mb-4 flex items-center justify-between">
          <span>Invested vs Current Valuation</span>
          <span className="text-xs text-gray-400 font-normal">Comparison</span>
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categories} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="type" stroke="#9ca3af" fontSize={12} tickLine={false} />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} tickFormatter={formatCurrency} />
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  backgroundColor: '#111827',
                  borderColor: '#374151',
                  borderRadius: '12px',
                  color: '#fff',
                }}
              />
              <Legend formatter={(value) => <span className="text-xs text-gray-300">{value}</span>} />
              <Bar dataKey="investedAmount" name="Invested Amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="currentValue" name="Current Value" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
