'use client';

import { useRouter } from 'next/navigation';
import { createExpense } from '@/lib/api';
import { ExpenseForm } from '@/components/ExpenseForm';

export default function NewExpensePage() {
  const router = useRouter();

  const handleSubmit = async (data: Parameters<typeof createExpense>[0]) => {
    try {
      await createExpense(data);
      router.push('/expenses');
    } catch (error) {
      console.error('Failed to create expense:', error);
      alert('Failed to create expense. Please try again.');
    }
  };

  return (
    <div className="max-w-3xl">
      <ExpenseForm onSubmit={handleSubmit} />
    </div>
  );
}
