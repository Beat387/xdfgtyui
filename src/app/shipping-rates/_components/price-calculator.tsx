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
import { Calculator, Package } from 'lucide-react';
import Link from 'next/link';

type Rate = {
  country: string;
  price1: string; // 1-10 kg
  price2: string; // 10-20 kg
  price3: string; // 20-30 kg
};

interface PriceCalculatorProps {
  rates: Rate[];
}

export function PriceCalculator({ rates }: PriceCalculatorProps) {
  const [country, setCountry] = useState<string>('');
  const [weight, setWeight] = useState<number | string>('');
  const [calculatedPrice, setCalculatedPrice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const countries = rates
    .map((r) => r.country)
    .sort((a, b) => a.localeCompare(b));

  const handleCalculate = () => {
    setError(null);
    setCalculatedPrice(null);

    const numericWeight = Number(weight);

    if (!country) {
      setError('Please select a country.');
      return;
    }
    if (isNaN(numericWeight) || numericWeight <= 0) {
      setError('Please enter a valid weight.');
      return;
    }
     if (numericWeight > 30) {
      setError('For shipments over 30 kg, please request a quote.');
      return;
    }

    const rate = rates.find((r) => r.country === country);
    if (!rate) {
      setError('Shipping rate not found for the selected country.');
      return;
    }

    let price;
    if (numericWeight <= 10) {
      price = rate.price1;
    } else if (numericWeight <= 20) {
      price = rate.price2;
    } else {
      price = rate.price3;
    }

    setCalculatedPrice(`SAR ${price}`);
  };

  return (
    <Card className="mb-12">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Calculator className="h-6 w-6 text-primary" />
          Estimate Shipping Cost
        </CardTitle>
        <CardDescription>
          Select a country and enter the weight to get an estimated shipping price in SAR.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label htmlFor="country-select">Country</label>
          <Select onValueChange={setCountry} value={country}>
            <SelectTrigger id="country-select">
              <SelectValue placeholder="Select a country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <label htmlFor="weight-input">Weight (kg)</label>
          <Input
            id="weight-input"
            type="number"
            placeholder="e.g., 15"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            min="0"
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
                    <Package className="h-5 w-5" />
                    <span>Estimated Price: {calculatedPrice}</span>
                </div>
            )}
            {error && (
                <p className="text-sm text-destructive">{error} {error.includes('over 30 kg') && <Link href="/wholesale" className="underline">Request a Quote</Link>}</p>
            )}
             <p className="text-xs text-muted-foreground pt-2">This is an estimate. Final charges depend on actual or volumetric weight, whichever is greater.</p>
        </CardFooter>
      )}
    </Card>
  );
}
