import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import type { Metadata } from 'next';
import { PriceCalculator } from "./_components/price-calculator";

export const metadata: Metadata = {
  title: 'Worldwide Shipping Rates (SPL)',
  description: 'We ship worldwide with Saudi Post (SPL). Find your country and the price by weight range.',
};

const rates1 = [
    { country: "Malaysia", دولة: "ماليزيا", price1: "297", price2: "483", price3: "633" },
    { country: "Mali", دولة: "مالي", price1: "297", price2: "483", price3: "633" },
    { country: "Mauritania", دولة: "موريتانيا", price1: "237", price2: "351", price3: "495" },
    { country: "Myanmar", دولة: "ميانمار", price1: "237", price2: "351", price3: "495" },
    { country: "Morocco", دولة: "المغرب", price1: "297", price2: "483", price3: "633" },
    { country: "Nigeria", دولة: "نيجيريا", price1: "297", price2: "422", price3: "564" },
    { country: "Netherlands", دولة: "هولندا", price1: "362", price2: "531", price3: "696" },
    { country: "New Zealand", دولة: "نيوزيلندا", price1: "362", price2: "531", price3: "696" },
    { country: "Oman", دولة: "عمان", price1: "277", price2: "364", price3: "519" },
    { country: "Pakistan", دولة: "باكستان", price1: "297", price2: "364", price3: "519" },
    { country: "Philippines", دولة: "الفلبين", price1: "297", price2: "364", price3: "519" },
    { country: "Poland", دولة: "بولندا", price1: "277", price2: "351", price3: "495" },
    { country: "Senegal", دولة: "السنغال", price1: "237", price2: "351", price3: "495" },
    { country: "Singapore", دولة: "سنغافورة", price1: "237", price2: "351", price3: "519" },
    { country: "South Africa", دولة: "جنوب أفريقيا", price1: "297", price2: "422", price3: "519" },
    { country: "Srilanka", دولة: "سريلانكا", price1: "327", price2: "351", price3: "495" },
    { country: "Spain", دولة: "إسبانيا", price1: "362", price2: "531", price3: "696" },
    { country: "Sweden", دولة: "السويد", price1: "362", price2: "531", price3: "696" },
    { country: "Switzerland", دولة: "سويسرا", price1: "362", price2: "531", price3: "696" },
    { country: "Tajikistan", دولة: "طاجيكستان", price1: "277", price2: "351", price3: "495" },
    { country: "Tunisia", دولة: "تونس", price1: "277", price2: "459", price3: "575" },
    { country: "Turkey", دولة: "تركيا", price1: "297", price2: "483", price3: "633" },
    { country: "UAE", دولة: "الإمارات المتحدة", price1: "277", price2: "364", price3: "519" },
    { country: "USA", دولة: "أمريكا", price1: "297", price2: "483", price3: "633" },
    { country: "UK", دولة: "بريطانيا", price1: "259", price2: "364", price3: "519" },
    { country: "Uzbekistan", دولة: "أوزبكستان", price1: "297", price2: "483", price3: "666" },
];

const rates2 = [
    { country: "Algeria", دولة: "الجزائر", price1: "297", price2: "483", price3: "563" },
    { country: "Australia", دولة: "أستراليا", price1: "362", price2: "531", price3: "696" },
    { country: "Austria", دولة: "النمسا", price1: "362", price2: "531", price3: "696" },
    { country: "Azerbaijan", دولة: "أذربيجان", price1: "297", price2: "459", price3: "614" },
    { country: "Bahrain", دولة: "البحرين", price1: "332", price2: "483", price3: "696" },
    { country: "Belgium", دولة: "بلجيكا", price1: "362", price2: "531", price3: "696" },
    { country: "Canada", دولة: "كندا", price1: "297", price2: "459", price3: "616" },
    { country: "Chad", دولة: "تشاد", price1: "297", price2: "459", price3: "616" },
    { country: "China", دولة: "الصين", price1: "297", price2: "483", price3: "633" },
    { country: "Cote d’ivoire", دولة: "ساحل العاج", price1: "297", price2: "459", price3: "614" },
    { country: "Czech", دولة: "التشيك", price1: "297", price2: "483", price3: "696" },
    { country: "Egypt", دولة: "مصر", price1: "237", price2: "351", price3: "519" },
    { country: "Ethiopia", دولة: "إثيوبيا", price1: "297", price2: "459", price3: "616" },
    { country: "Finland", دولة: "فنلندا", price1: "362", price2: "531", price3: "696" },
    { country: "France", دولة: "فرنسا", price1: "362", price2: "531", price3: "696" },
    { country: "Germany", دولة: "ألمانيا", price1: "362", price2: "531", price3: "696" },
    { country: "Greece", دولة: "اليونان", price1: "297", price2: "459", price3: "616" },
    { country: "India", دولة: "الهند", price1: "297", price2: "364", price3: "519" },
    { country: "Indonesia", دولة: "إندونيسيا", price1: "277", price2: "364", price3: "519" },
    { country: "Iraq", دولة: "العراق", price1: "297", price2: "483", price3: "633" },
    { country: "Ireland", دولة: "أيرلندا", price1: "362", price2: "531", price3: "696" },
    { country: "Italy", دولة: "إيطاليا", price1: "362", price2: "531", price3: "696" },
    { country: "Japan", دولة: "اليابان", price1: "362", price2: "531", price3: "696" },
    { country: "Jordan", دولة: "الأردن", price1: "297", price2: "459", price3: "614" },
    { country: "Kazakhstan", دولة: "كازاخستان", price1: "297", price2: "483", price3: "633" },
    { country: "Kenya", دولة: "كينيا", price1: "297", price2: "459", price3: "531" },
    { country: "Kuwait", دولة: "الكويت", price1: "237", price2: "265", price3: "309" },
];

const allRates = [...rates1, ...rates2];

const RatesTable = ({ rates, title }: { rates: typeof rates1, title: string }) => (
    <Card className="mb-8">
        <CardContent className="p-0">
            <h3 className="p-4 font-headline text-lg font-bold">{title}</h3>
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="text-right" dir="rtl">الدولة</TableHead>
                            <TableHead>Country</TableHead>
                            <TableHead className="whitespace-nowrap text-right">1–10 kg (SAR)</TableHead>
                            <TableHead className="whitespace-nowrap text-right">10–20 kg (SAR)</TableHead>
                            <TableHead className="whitespace-nowrap text-right">20–30 kg (SAR)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {rates.map((rate) => (
                            <TableRow key={rate.country}>
                                <TableCell className="text-right font-medium" dir="rtl">{rate.دولة}</TableCell>
                                <TableCell className="font-medium">{rate.country}</TableCell>
                                <TableCell className="text-right">{rate.price1}</TableCell>
                                <TableCell className="text-right">{rate.price2}</TableCell>
                                <TableCell className="text-right">{rate.price3}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </CardContent>
    </Card>
);

export default function ShippingRatesPage() {
    const lastUpdated = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
                    Worldwide Shipping Rates (SPL)
                </h1>
                <p className="mt-3 text-lg text-muted-foreground">
                    We ship worldwide with Saudi Post (SPL). Find your country and the price by weight range. Rates are shown in SAR and may be updated by SPL. Final charges depend on actual or volumetric weight (whichever is greater).
                </p>
            </div>

            <PriceCalculator rates={allRates} />

            <div className="my-12 text-center bg-secondary text-secondary-foreground p-6 rounded-lg">
                <h2 className="text-3xl font-bold font-headline">SPL</h2>
                <p className="text-2xl mt-2" dir="rtl">نقدم لك أفضل خدمات الشحن</p>
                <p className="text-xl" dir="rtl">إلى أي مكان في العالم بأفضل الأسعار</p>
                <p className="mt-4 text-lg">We offer you the best shipping services</p>
                <p className="text-lg">Ship anywhere worldwide with the best prices</p>
            </div>
            
            <RatesTable rates={rates2.sort((a,b) => a.country.localeCompare(b.country))} title="Countries A-K" />
            <RatesTable rates={rates1.sort((a,b) => a.country.localeCompare(b.country))} title="Countries M-Z" />

            <div className="my-12 space-y-2 text-center text-muted-foreground">
                <p>SPL is pleased to provide you with easy delivery through multiple branches from Makkah and Madinah to anywhere in the world, at the lowest prices.</p>
                <p>SPL dengan senang hati memberikan Anda layanan pengiriman melalui berbagai cabang dari Mekkah dan Madinah ke seluruh dunia, dengan harga termurah.</p>
                <p>Saudi Post | SPL a l’honneur de vous proposer des services de livraison rapides et aux prix les plus bas par l’intermédiaire de nombreuses succursales au départ de La Mecque et de Médine vers n’importe quelle destination dans le monde.</p>
                <p>SPL bir çok şubesi aracılığıyla Mekke ve Medine'den dünyanın her yerine en düşük fiyatlarla kolay teslimat hizmetleri sunmaktan memnuniyet duyar.</p>
            </div>

            <div className="mt-8 text-sm text-muted-foreground space-y-2 text-center border-t pt-8">
                <h3 className="font-semibold text-foreground text-lg">Please Note:</h3>
                <ul className="list-none space-y-1">
                    <li>Rates shown in SAR</li>
                    <li>Weight bands: 1–10 kg, 10–20 kg, 20–30 kg</li>
                    <li>Prices may change based on SPL updates</li>
                    <li>For shipments above 30 kg, please <a href="/wholesale" className="text-primary underline">Request a Quote</a></li>
                    <li>Volumetric weight = (L × W × H in cm) ÷ 5000</li>
                </ul>
            </div>

             <p className="text-xs text-muted-foreground mt-8 text-center">Last updated: {lastUpdated}</p>
        </div>
    </div>
  );
}
