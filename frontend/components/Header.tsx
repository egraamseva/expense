'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  
  const getTitle = () => {
    if (pathname === '/') return 'Dashboard';
    if (pathname === '/expenses') return 'Expenses';
    if (pathname?.startsWith('/expenses/new')) return 'New Expense';
    if (pathname?.startsWith('/expenses/')) return 'Edit Expense';
    return 'Dashboard';
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6">
        <h1 className="text-xl font-semibold text-foreground">{getTitle()}</h1>
        <div className="flex items-center gap-3">
          <Link href="/expenses/new">
            <Button className="gap-2 h-9 bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus className="h-4 w-4" />
              Quick Create
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
