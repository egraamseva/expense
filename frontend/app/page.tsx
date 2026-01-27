'use client';

import { Dashboard } from '@/components/Dashboard';
import { CurrencyConverter } from '@/components/CurrencyConverter';

export default function Home() {
  return (
    <div className="space-y-8">
      <Dashboard />
      <div className="max-w-2xl">
        <CurrencyConverter />
      </div>
    </div>
  );
}
