"use client";

import { useState } from 'react';
import type { ShippingRate } from '@/lib/data';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from '@/components/ui/card';

interface SearchableTableProps {
    rates: ShippingRate[];
}

export function SearchableTable({ rates }: SearchableTableProps) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredRates = rates.filter(rate =>
        rate.Country.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="mb-4">
                <Input
                    type="text"
                    placeholder="Search for a country..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                />
            </div>
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Country</TableHead>
                                <TableHead className="text-right">1–10 kg (SAR)</TableHead>
                                <TableHead className="text-right">10–20 kg (SAR)</TableHead>
                                <TableHead className="text-right">20–30 kg (SAR)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredRates.length > 0 ? (
                                filteredRates.map((rate) => (
                                    <TableRow key={rate.Country}>
                                        <TableCell className="font-medium">{rate.Country}</TableCell>
                                        <TableCell className="text-right">{rate['1-10 kg (SAR)']}</TableCell>
                                        <TableCell className="text-right">{rate['10-20 kg (SAR)']}</TableCell>
                                        <TableCell className="text-right">{rate['20-30 kg (SAR)']}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">
                                        No results found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
