'use client';

import { Expense } from '@/lib/api';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Trash2, Edit, Plus, GripVertical } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => Promise<void>;
}

export function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      await onDelete(id);
    }
  };

  if (expenses.length === 0) {
    return (
      <Card className="border-0 bg-card">
        <CardContent className="py-16">
          <div className="text-center space-y-4 max-w-md mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <Plus className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No expenses found</h3>
              <p className="text-sm text-muted-foreground mb-6">Create your first expense to get started</p>
            </div>
            <Link href="/expenses/new">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Expense
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 bg-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold">Expenses</CardTitle>
            <CardDescription className="mt-1">Manage your expense records</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="text-xs">
              Customize Columns
            </Button>
            <Link href="/expenses/new">
              <Button size="sm" className="gap-2">
                <Plus className="h-3 w-3" />
                Add Section
              </Button>
            </Link>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-muted/50 border-b border-border">
                <TableHead className="w-12">
                  <input type="checkbox" className="rounded border-border" />
                </TableHead>
                <TableHead className="w-12"></TableHead>
                <TableHead className="font-medium">Title</TableHead>
                <TableHead className="font-medium">Category</TableHead>
                <TableHead className="font-medium">Status</TableHead>
                <TableHead className="font-medium">Amount</TableHead>
                <TableHead className="font-medium">Date</TableHead>
                <TableHead className="text-right font-medium">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((expense) => (
                <TableRow 
                  key={expense.id} 
                  className="hover:bg-muted/30 border-b border-border"
                >
                  <TableCell>
                    <input type="checkbox" className="rounded border-border" />
                  </TableCell>
                  <TableCell>
                    <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
                  </TableCell>
                  <TableCell className="font-medium text-foreground">{expense.title}</TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">{expense.category}</span>
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-[#22c55e]/10 text-[#22c55e]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]"></div>
                      Active
                    </span>
                  </TableCell>
                  <TableCell className="font-semibold text-foreground">
                    {expense.amount.toLocaleString('en-US', { 
                      style: 'currency', 
                      currency: expense.currency,
                      minimumFractionDigits: 2 
                    })}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {new Date(expense.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-1 justify-end">
                      <Link href={`/expenses/${expense.id}`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(expense.id)}
                        className="h-8 w-8 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
