'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calculator, DollarSign } from 'lucide-react';
import Link from 'next/link';

type Pricing = {
  variety: string;
  grade1: string;
  grade2: string;
};

interface PriceCalculatorProps {
  pricingData: Pricing[];
}

export function PriceCalculator({ pricingData }: PriceCalculatorProps) {
  const [variety, setVariety] = useState<string>('');
  const [grade, setGrade] = useState<string>('');
  const [weight, setWeight] = useState<number | string>(50);
  const [calculatedPrice, setCalculatedPrice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const selectedVarietyData = pricingData.find(p => p.variety === variety);

  const handleCalculate = () => {
    setError(null);
    setCalculatedPrice(null);

    const numericWeight = Number(weight);
    
    if (!variety) {
        setError('Please select a date variety.');
        return;
    }
    if (!grade) {
        setError('Please select a grade.');
        return;
    }
    if (isNaN(numericWeight) || numericWeight < 50) {
      setError('Minimum order quantity is 50 kg.');
      return;
    }

    const priceString = grade === 'Grade 1' ? selectedVarietyData?.grade1 : selectedVarietyData?.grade2;

    if (!priceString || !priceString.startsWith('$')) {
        setError('Price not available for this selection. Please request a quote.');
        return;
    }

    const pricePerKg = parseFloat(priceString.replace('$', ''));
    if (isNaN(pricePerKg)) {
         setError('Price not available for this selection. Please request a quote.');
        return;
    }

    const basePrice = pricePerKg * numericWeight;
    const finalPrice = basePrice * 1.15; // Apply 15% tax

    setCalculatedPrice(`$${finalPrice.toFixed(2)} USD`);
  };

  return (
    <Card className="my-12">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Calculator className="h-6 w-6 text-primary" />
          Estimate Your Order Cost
        </CardTitle>
        <CardDescription>
          Select a variety, grade, and weight to get an estimated price in USD (includes 15% tax).
        </CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <label htmlFor="variety-select">Variety</label>
          <Select onValueChange={(value) => { setVariety(value); setGrade(''); }} value={variety}>
            <SelectTrigger id="variety-select">
              <SelectValue placeholder="Select a variety" />
            </SelectTrigger>
            <SelectContent>
              {pricingData.map((p) => (
                <SelectItem key={p.variety} value={p.variety}>
                  {p.variety}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <label htmlFor="grade-select">Grade</label>
          <Select onValueChange={setGrade} value={grade} disabled={!variety}>
            <SelectTrigger id="grade-select">
              <SelectValue placeholder="Select a grade" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="Grade 1">Grade 1</SelectItem>
                <SelectItem value="Grade 2">Grade 2</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <label htmlFor="weight-input">Weight (kg)</label>
          <Input
            id="weight-input"
            type="number"
            placeholder="e.g., 50"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            min="50"
          />
        </div>
        <div className="flex items-end">
            <Button onClick={handleCalculate} className="w-full">
                Calculate
            </Button>
        </div>
      </CardContent>
      {(calculatedPrice || error) && (
        <CardFooter className="flex-col items-start gap-2 border-t px-6 py-4">
             {calculatedPrice && (
                <div className="text-lg font-bold text-primary flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    <span>Estimated Total: {calculatedPrice}</span>
                </div>
            )}
            {error && (
                <p className="text-sm text-destructive">{error} {error.includes('quote') && <Link href="/wholesale" className="underline">Request a Quote</Link>}</p>
            )}
             <p className="text-xs text-muted-foreground pt-2">This is an estimate. Final price may vary. Shipping is quoted separately.</p>
        </CardFooter>
      )}
    </Card>
  );
}
