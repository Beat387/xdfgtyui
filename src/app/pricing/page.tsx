import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCaption,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { pricing } from "@/lib/data";
import type { Metadata } from 'next';
import { PriceCalculator } from "./_components/price-calculator";

export const metadata: Metadata = {
  title: 'Pricing (USD/kg)',
  description: 'View our current wholesale price list for premium Madinah dates. Prices are in USD per kg. MOQ 50 kg.',
};

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Current Price List (USD per kg)
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            We offer competitive, farm-direct pricing for our export-grade dates.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-secondary">Wholesale Prices</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption className="text-left mt-6 space-y-2 text-sm text-muted-foreground">
                <p><strong>Please Note:</strong></p>
                <ul className="list-disc list-inside">
                  <li>Prices shown in USD.</li>
                  <li>VAT 15% applies to orders delivered inside Saudi Arabia.</li>
                  <li>Shipping is quoted separately.</li>
                  <li>Prices may vary by season and quantity.</li>
                  <li>Minimum Order Quantity (MOQ) is <strong>50 kg</strong>.</li>
                </ul>
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[250px] font-bold">Variety</TableHead>
                  <TableHead className="text-right font-bold">Grade 1</TableHead>
                  <TableHead className="text-right font-bold">Grade 2</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pricing.map((item) => (
                  <TableRow key={item.variety}>
                    <TableCell className="font-medium">{item.variety}</TableCell>
                    <TableCell className="text-right">{item.grade1}</TableCell>
                    <TableCell className="text-right">{item.grade2}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <PriceCalculator pricingData={pricing} />
      </div>
    </div>
  );
}
