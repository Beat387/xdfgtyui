import { promises as fs } from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import type { Metadata } from 'next';
import { siteConfig, type ShippingRate } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCaption,
} from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { SearchableTable } from './_components/searchable-table';

export const metadata: Metadata = {
  title: 'Worldwide Shipping Rates (SPL)',
  description: 'View our worldwide shipping rates with Saudi Post (SPL). Competitive rates for various weight ranges, updated regularly.',
};

async function getShippingRates(): Promise<ShippingRate[]> {
    const filePath = path.join(process.cwd(), 'src', 'lib', 'spl-rates.csv');
    try {
        const fileContent = await fs.readFile(filePath, 'utf8');
        const records = parse(fileContent, {
            columns: true,
            skip_empty_lines: true,
        });
        return records;
    } catch (error) {
        console.error("Error reading or parsing shipping rates CSV:", error);
        return [];
    }
}

export default async function ShippingRatesPage() {
    const rates = await getShippingRates();
    const lastUpdated = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
                    Worldwide Shipping Rates (SPL)
                </h1>
                <p className="mt-3 max-w-3xl mx-auto text-lg text-muted-foreground">
                    We ship worldwide with Saudi Post (SPL) at competitive rates. Find your country and the price by weight range. Rates are shown in SAR and may be updated by SPL. Final charges depend on actual or volumetric weight (whichever is greater).
                </p>
                <p className="text-sm text-muted-foreground mt-2">Last updated: {lastUpdated}</p>
            </div>

            <SearchableTable rates={rates} />

            <div className="mt-8 text-center">
                 <Button asChild>
                    <a href="/spl-rate-card.pdf" download>
                        <Download className="mr-2 h-4 w-4" />
                        Download Official Rate Card (PDF)
                    </a>
                </Button>
            </div>

            <div className="mt-12 text-sm text-muted-foreground space-y-2">
                <h3 className="font-semibold text-foreground">Please Note:</h3>
                <ul className="list-disc list-inside space-y-1">
                    <li>Handling time: 1–3 business days after confirmation.</li>
                    <li>Transit time varies by destination and carrier/customs.</li>
                    <li>Volumetric weight = (L × W × H in cm) ÷ 5000.</li>
                    <li>For shipments above 30 kg or special requests, please <a href="/wholesale" className="text-primary underline">Request a Quote</a>.</li>
                    <li>We are not responsible for carrier/customs delays after dispatch.</li>
                </ul>
            </div>
        </div>
    </div>
  );
}
