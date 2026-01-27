'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Expense, getExpense, updateExpense } from '@/lib/api';
import { ExpenseForm } from '@/components/ExpenseForm';

export default function EditExpensePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExpense();
  }, [id]);

  const loadExpense = async () => {
    try {
      const data = await getExpense(id);
      setExpense(data);
    } catch (error) {
      console.error('Failed to load expense:', error);
      alert('Failed to load expense. Redirecting...');
      router.push('/expenses');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data: Parameters<typeof updateExpense>[1]) => {
    try {
      await updateExpense(id, data);
      router.push('/expenses');
    } catch (error) {
      console.error('Failed to update expense:', error);
      alert('Failed to update expense. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center space-y-3">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary/20 border-t-primary mx-auto"></div>
          <p className="text-sm text-muted-foreground">Loading expense...</p>
        </div>
      </div>
    );
  }

  if (!expense) {
    return null;
  }

  return (
    <div className="max-w-3xl">
      <ExpenseForm
        expense={expense}
        onSubmit={handleSubmit}
        onCancel={() => router.push('/expenses')}
      />
    </div>
  );
}
