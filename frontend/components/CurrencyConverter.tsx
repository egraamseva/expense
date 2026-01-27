'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { convertCurrency } from '@/lib/api';
import { ArrowRightLeft } from 'lucide-react';

const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'INR', 'CAD', 'AUD'];

export function CurrencyConverter() {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [convertedAmount, setConvertedAmount] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConvert = async () => {
    if (!amount || parseFloat(amount) <= 0) return;
    
    setLoading(true);
    try {
      const result = await convertCurrency(parseFloat(amount), fromCurrency, toCurrency);
      setConvertedAmount(result.converted_amount);
    } catch (error) {
      console.error('Conversion error:', error);
      alert('Failed to convert currency. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-0 bg-card">
      <CardHeader>
        <div className="flex items-center gap-2">
          <ArrowRightLeft className="h-4 w-4 text-muted-foreground" />
          <CardTitle className="text-lg font-semibold">Currency Converter</CardTitle>
        </div>
        <CardDescription>Convert between different currencies</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="amount" className="text-sm font-medium text-foreground">Amount</label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="bg-background border-border"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="from-currency" className="text-sm font-medium text-foreground">From</label>
            <Select value={fromCurrency} onValueChange={setFromCurrency}>
              <SelectTrigger id="from-currency" className="bg-background border-border">
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border z-[100]">
                {CURRENCIES.map((curr) => (
                  <SelectItem key={curr} value={curr}>
                    {curr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="to-currency" className="text-sm font-medium text-foreground">To</label>
          <Select value={toCurrency} onValueChange={setToCurrency}>
            <SelectTrigger id="to-currency" className="bg-background border-border">
              <SelectValue placeholder="Select currency" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border z-[100]">
              {CURRENCIES.map((curr) => (
                <SelectItem key={curr} value={curr}>
                  {curr}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button 
          onClick={handleConvert} 
          disabled={loading || !amount} 
          className="w-full"
        >
          {loading ? 'Converting...' : 'Convert'}
        </Button>
        {convertedAmount !== null && (
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <div className="text-sm text-muted-foreground mb-1">Converted Amount</div>
            <div className="text-2xl font-bold text-foreground">
              {convertedAmount.toLocaleString('en-US', { 
                style: 'currency', 
                currency: toCurrency,
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
