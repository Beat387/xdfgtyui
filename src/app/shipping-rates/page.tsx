import type { Metadata } from 'next';
import { PriceCalculator } from "./_components/price-calculator";
import { pricing } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Price Calculator',
  description: 'Estimate the cost of your bulk date order. Select your desired variety, grade, and quantity to see the price in USD, including taxes.',
};

export default function PriceCalculatorPage() {
    const lastUpdated = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
                    Date Price Calculator
                </h1>
                <p className="mt-3 text-lg text-muted-foreground">
                    Estimate the cost of your order. Select the variety, grade, and quantity (in kg) to get a price estimate in USD.
                </p>
            </div>

            <PriceCalculator pricingData={pricing} />

            <div className="mt-8 text-sm text-muted-foreground space-y-2 text-center border-t pt-8">
                <h3 className="font-semibold text-foreground text-lg">Please Note:</h3>
                <ul className="list-none space-y-1">
                    <li>Prices shown in USD and include a 15% tax.</li>
                    <li>Shipping is free worldwide.</li>
                    <li>Prices may vary by season and final quantity.</li>
                    <li>Minimum Order Quantity (MOQ) is <strong>50 kg</strong>.</li>
                    <li>For varieties listed as "Request Price", please use the wholesale form for a custom quote.</li>
                </ul>
            </div>

             <p className="text-xs text-muted-foreground mt-8 text-center">Last updated: {lastUpdated}</p>
        </div>
    </div>
  );
}
