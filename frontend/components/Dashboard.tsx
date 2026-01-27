'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getExpenseStats, ExpenseStats } from '@/lib/api';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Receipt, DollarSign, Calendar, TrendingUp, TrendingDown, Plus, ArrowUp, ArrowDown } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export function Dashboard() {
  const [stats, setStats] = useState<ExpenseStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('3months');

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getExpenseStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center space-y-3">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary/20 border-t-primary mx-auto"></div>
          <p className="text-sm text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!stats || stats.total_expenses === 0) {
    return (
      <Card className="border-0 bg-card">
        <CardContent className="py-16">
          <div className="text-center space-y-4 max-w-md mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <Receipt className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No expenses yet</h3>
              <p className="text-sm text-muted-foreground mb-6">Get started by creating your first expense</p>
            </div>
            <Link href="/expenses/new">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Expense
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  const categoryData = Object.entries(stats.category_breakdown)
    .filter(([_, value]) => value > 0)
    .map(([name, value]) => ({ name, value }));

  // Calculate trends (mock for now, you can implement real trend calculation)
  const totalTrend = 12.5;
  const monthTrend = 4.5;
  const expensesTrend = -2.3;

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-0 bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {stats.total_amount.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 })}
            </div>
            <div className="flex items-center gap-1 text-xs mt-1">
              <div className="flex items-center gap-1 text-[#22c55e]">
                <ArrowUp className="h-3 w-3" />
                <span>{totalTrend}%</span>
              </div>
              <span className="text-muted-foreground">Trending up this month</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Expenses for the last 6 months</p>
          </CardContent>
        </Card>

        <Card className="border-0 bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.total_expenses}</div>
            <div className="flex items-center gap-1 text-xs mt-1">
              <div className="flex items-center gap-1 text-[#ef4444]">
                <ArrowDown className="h-3 w-3" />
                <span>{Math.abs(expensesTrend)}%</span>
              </div>
              <span className="text-muted-foreground">Down {Math.abs(expensesTrend)}% this period</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">All time records</p>
          </CardContent>
        </Card>

        <Card className="border-0 bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {stats.total_amount_current_month.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 })}
            </div>
            <div className="flex items-center gap-1 text-xs mt-1">
              <div className="flex items-center gap-1 text-[#22c55e]">
                <ArrowUp className="h-3 w-3" />
                <span>{monthTrend}%</span>
              </div>
              <span className="text-muted-foreground">Strong spending activity</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Current month spending</p>
          </CardContent>
        </Card>

        <Card className="border-0 bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Growth Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{monthTrend}%</div>
            <div className="flex items-center gap-1 text-xs mt-1">
              <div className="flex items-center gap-1 text-[#22c55e]">
                <ArrowUp className="h-3 w-3" />
                <span>+{monthTrend}%</span>
              </div>
              <span className="text-muted-foreground">Steady performance increase</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Meets growth projections</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart Section */}
      <Card className="border-0 bg-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">Total Expenses</CardTitle>
              <CardDescription className="mt-1">Total for the last 3 months</CardDescription>
            </div>
            <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
              {['3months', '30days', '7days'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
                    timeRange === range
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {range === '3months' ? 'Last 3 months' : range === '30days' ? 'Last 30 days' : 'Last 7 days'}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {stats.monthly_totals.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={stats.monthly_totals}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.1} />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  stroke="hsl(var(--border))"
                />
                <YAxis 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  stroke="hsl(var(--border))"
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px',
                    padding: '8px 12px'
                  }}
                  formatter={(value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                />
                <Area 
                  type="monotone" 
                  dataKey="total" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  fill="url(#colorTotal)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <TrendingDown className="h-12 w-12 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No monthly data available</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      {categoryData.length > 0 && (
        <Card className="border-0 bg-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Category Breakdown</CardTitle>
            <CardDescription>Spending distribution by category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      innerRadius={50}
                      fill="#8884d8"
                      dataKey="value"
                      paddingAngle={2}
                    >
                      {categoryData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {categoryData.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-sm font-medium text-foreground">{item.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      {item.value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
