import { QuoteForm } from './_components/quote-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wholesale & Private Label',
  description: 'Request a quote for bulk orders of premium Madinah dates. We cater to importers, distributors, and offer private label services with custom packaging.',
};

export default function WholesalePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-secondary">
            Wholesale & Private Label
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
            For importers, distributors, and private labels. Please fill out the form below to receive a personalized quote for your business needs. We reply within 1 business day.
          </p>
          <p className="mt-2 text-sm text-primary font-semibold">Minimum Order Quantity (MOQ): 50 kg</p>
        </div>
        
        <QuoteForm />
        
      </div>
    </div>
  );
}
