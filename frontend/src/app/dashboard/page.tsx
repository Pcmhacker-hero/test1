'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Navbar } from '../../components/Navbar';
import { SummaryCards } from '../../components/SummaryCards';
import { PortfolioCharts } from '../../components/PortfolioCharts';
import { InvestmentsTable } from '../../components/InvestmentsTable';
import { InvestmentModal, InvestmentItem } from '../../components/InvestmentModal';
import { DeleteModal } from '../../components/DeleteModal';

export default function DashboardPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();

  const [summary, setSummary] = useState<any>(null);
  const [summaryLoading, setSummaryLoading] = useState(true);

  const [investments, setInvestments] = useState<InvestmentItem[]>([]);
  const [tableLoading, setTableLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('');

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InvestmentItem | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState<InvestmentItem | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [authLoading, isAuthenticated, router]);

  const fetchSummary = useCallback(async () => {
    try {
      setSummaryLoading(true);
      const res = await api.get('/portfolio/summary');
      setSummary(res.data);
    } catch (err) {
      console.error('Failed to fetch portfolio summary:', err);
    } finally {
      setSummaryLoading(false);
    }
  }, []);

  const fetchInvestments = useCallback(async () => {
    try {
      setTableLoading(true);
      const res = await api.get('/investments', {
        params: {
          search,
          type: selectedType,
          page: currentPage,
          limit: 10,
        },
      });
      setInvestments(res.data.data || []);
      setTotalCount(res.data.meta?.total || 0);
      setTotalPages(res.data.meta?.totalPages || 1);
    } catch (err) {
      console.error('Failed to fetch investments:', err);
    } finally {
      setTableLoading(false);
    }
  }, [search, selectedType, currentPage]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchSummary();
      fetchInvestments();
    }
  }, [isAuthenticated, fetchSummary, fetchInvestments]);

  const handleAddClick = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (item: InvestmentItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (item: InvestmentItem) => {
    setDeletingItem(item);
    setIsDeleteOpen(true);
  };

  const handleSaveInvestment = async (formData: InvestmentItem) => {
    if (editingItem && editingItem.id) {
      await api.put(`/investments/${editingItem.id}`, formData);
    } else {
      await api.post('/investments', formData);
    }
    fetchSummary();
    fetchInvestments();
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem || !deletingItem.id) return;
    try {
      setDeleteLoading(true);
      await api.delete(`/investments/${deletingItem.id}`);
      setIsDeleteOpen(false);
      setDeletingItem(null);
      fetchSummary();
      fetchInvestments();
    } catch (err) {
      console.error('Failed to delete investment:', err);
    } finally {
      setDeleteLoading(false);
    }
  };

  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-100 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Header Banner */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Portfolio Dashboard
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Real-time monitoring of your financial assets, total valuation, and performance analytics.
            </p>
          </div>
        </div>

        {/* Portfolio KPI Summary Cards */}
        <SummaryCards summary={summary} loading={summaryLoading} />

        {/* Analytics Charts */}
        <PortfolioCharts categories={summary?.categoryBreakdown} loading={summaryLoading} />

        {/* Investments CRUD Table */}
        <InvestmentsTable
          investments={investments}
          totalCount={totalCount}
          currentPage={currentPage}
          totalPages={totalPages}
          loading={tableLoading}
          search={search}
          onSearchChange={(val) => {
            setSearch(val);
            setCurrentPage(1);
          }}
          selectedType={selectedType}
          onTypeChange={(val) => {
            setSelectedType(val);
            setCurrentPage(1);
          }}
          onPageChange={(page) => setCurrentPage(page)}
          onAddClick={handleAddClick}
          onEditClick={handleEditClick}
          onDeleteClick={handleDeleteClick}
        />
      </main>

      {/* Modals */}
      <InvestmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveInvestment}
        initialData={editingItem}
      />

      <DeleteModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        investmentName={deletingItem?.investmentName}
        loading={deleteLoading}
      />
    </div>
  );
}
