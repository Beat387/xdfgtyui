import type { Metadata } from 'next';
import { pricing } from '@/lib/data';
import { PriceCalculator } from './_components/price-calculator';

export const metadata: Metadata = {
  title: 'Price Calculator',
  description: 'Estimate the cost of your bulk date order with our easy-to-use price calculator.',
};

export default function PriceCalculatorPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Order Price Calculator
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Get an instant estimate for your date order. Select the variety, grade, and weight.
          </p>
        </div>

        <PriceCalculator pricingData={pricing} />
      </div>
    </div>
  );
}
