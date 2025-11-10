import type { Metadata } from 'next';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Worldwide Shipping Rates (SPL)',
  description: 'View our worldwide shipping rates with Saudi Post (SPL). Competitive prices for shipping from Saudi Arabia.',
};

const table1Data = [
    { country: 'Malaysia', countryAr: 'ماليزيا', price1: '297', price2: '483', price3: '633' },
    { country: 'Mali', countryAr: 'مالي', price1: '297', price2: '483', price3: '633' },
    { country: 'Mauritania', countryAr: 'موريتانيا', price1: '237', price2: '351', price3: '495' },
    { country: 'Myanmar', countryAr: 'ميانمار', price1: '237', price2: '351', price3: '495' },
    { country: 'Morocco', countryAr: 'المغرب', price1: '297', price2: '483', price3: '633' },
    { country: 'Nigeria', countryAr: 'نيجيريا', price1: '297', price2: '422', price3: '564' },
    { country: 'Netherlands', countryAr: 'هولندا', price1: '362', price2: '531', price3: '696' },
    { country: 'New Zealand', countryAr: 'نيوزيلندا', price1: '362', price2: '531', price3: '696' },
    { country: 'Oman', countryAr: 'عمان', price1: '277', price2: '364', price3: '519' },
    { country: 'Pakistan', countryAr: 'باكستان', price1: '297', price2: '364', price3: '519' },
    { country: 'Philippines', countryAr: 'الفلبين', price1: '297', price2: '364', price3: '519' },
    { country: 'Poland', countryAr: 'بولندا', price1: '277', price2: '351', price3: '495' },
    { country: 'Senegal', countryAr: 'السنغال', price1: '237', price2: '351', price3: '495' },
    { country: 'Singapore', countryAr: 'سنغافورة', price1: '237', price2: '351', price3: '519' },
    { country: 'South Africa', countryAr: 'جنوب أفريقيا', price1: '297', price2: '422', price3: '519' },
    { country: 'Srilanka', countryAr: 'سريلانكا', price1: '327', price2: '351', price3: '495' },
    { country: 'Spain', countryAr: 'إسبانيا', price1: '362', price2: '531', price3: '696' },
    { country: 'Sweden', countryAr: 'السويد', price1: '362', price2: '531', price3: '696' },
    { country: 'Switzerland', countryAr: 'سويسرا', price1: '362', price2: '531', price3: '696' },
    { country: 'Tajikistan', countryAr: 'طاجيكستان', price1: '277', price2: '351', price3: '495' },
    { country: 'Tunisia', countryAr: 'تونس', price1: '277', price2: '459', price3: '575' },
    { country: 'Turkey', countryAr: 'تركيا', price1: '297', price2: '483', price3: '633' },
    { country: 'UAE', countryAr: 'الإمارات المتحدة', price1: '277', price2: '364', price3: '519' },
    { country: 'USA', countryAr: 'أمريكا', price1: '297', price2: '483', price3: '633' },
    { country: 'UK', countryAr: 'بريطانيا', price1: '259', price2: '364', price3: '519' },
    { country: 'Uzbekistan', countryAr: 'أوزبكستان', price1: '297', price2: '483', price3: '666' },
];

const table2Data = [
    { country: 'Algeria', countryAr: 'الجزائر', price1: '297', price2: '483', price3: '563' },
    { country: 'Australia', countryAr: 'أستراليا', price1: '362', price2: '531', price3: '696' },
    { country: 'Austria', countryAr: 'النمسا', price1: '362', price2: '531', price3: '696' },
    { country: 'Azerbaijan', countryAr: 'أذربيجان', price1: '297', price2: '459', price3: '614' },
    { country: 'Bahrain', countryAr: 'البحرين', price1: '332', price2: '483', price3: '696' },
    { country: 'Belgium', countryAr: 'بلجيكا', price1: '362', price2: '531', price3: '696' },
    { country: 'Canada', countryAr: 'كندا', price1: '297', price2: '459', price3: '616' },
    { country: 'Chad', countryAr: 'تشاد', price1: '297', price2: '459', price3: '616' },
    { country: 'China', countryAr: 'الصين', price1: '297', price2: '483', price3: '633' },
    { country: 'Cote d’ivoire', countryAr: 'ساحل العاج', price1: '297', price2: '459', price3: '614' },
    { country: 'Czech', countryAr: 'التشيك', price1: '297', price2: '483', price3: '696' },
    { country: 'Egypt', countryAr: 'مصر', price1: '237', price2: '351', price3: '519' },
    { country: 'Ethiopia', countryAr: 'إثيوبيا', price1: '297', price2: '459', price3: '616' },
    { country: 'Finland', countryAr: 'فنلندا', price1: '362', price2: '531', price3: '696' },
    { country: 'France', countryAr: 'فرنسا', price1: '362', price2: '531', price3: '696' },
    { country: 'Germany', countryAr: 'ألمانيا', price1: '362', price2: '531', price3: '696' },
    { country: 'Greece', countryAr: 'اليونان', price1: '297', price2: '459', price3: '616' },
    { country: 'India', countryAr: 'الهند', price1: '297', price2: '364', price3: '519' },
    { country: 'Indonesia', countryAr: 'إندونيسيا', price1: '277', price2: '364', price3: '519' },
    { country: 'Iraq', countryAr: 'العراق', price1: '297', price2: '483', price3: '633' },
    { country: 'Ireland', countryAr: 'أيرلندا', price1: '362', price2: '531', price3: '696' },
    { country: 'Italy', countryAr: 'إيطاليا', price1: '362', price2: '531', price3: '696' },
    { country: 'Japan', countryAr: 'اليابان', price1: '362', price2: '531', price3: '696' },
    { country: 'Jordan', countryAr: 'الأردن', price1: '297', price2: '459', price3: '614' },
    { country: 'Kazakhstan', countryAr: 'كازاخستان', price1: '297', price2: '483', price3: '633' },
    { country: 'Kenya', countryAr: 'كينيا', price1: '297', price2: '459', price3: '531' },
    { country: 'Kuwait', countryAr: 'الكويت', price1: '237', price2: '265', price3: '309' },
];

const ShippingTable = ({ data }: { data: typeof table1Data }) => (
    <div className="overflow-x-auto">
        <Table className="min-w-full">
            <TableHeader>
                <TableRow>
                    <TableHead className="text-right" dir="rtl">الدولة</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead className="text-right">1-10 kg (SAR)</TableHead>
                    <TableHead className="text-right">10-20 kg (SAR)</TableHead>
                    <TableHead className="text-right">20-30 kg (SAR)</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((rate) => (
                    <TableRow key={rate.country}>
                        <TableCell className="text-right font-medium" dir="rtl">{rate.countryAr}</TableCell>
                        <TableCell>{rate.country}</TableCell>
                        <TableCell className="text-right">{rate.price1}</TableCell>
                        <TableCell className="text-right">{rate.price2}</TableCell>
                        <TableCell className="text-right">{rate.price3}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    </div>
);


export default function ShippingRatesPage() {
    const lastUpdated = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
                    SPL
                </h1>
                <p className="mt-3 text-2xl font-headline text-secondary">
                    نقدم لك أفضل خدمات الشحن
                </p>
                <p className="mt-1 text-lg text-muted-foreground">
                    إلى أي مكان في العالم بأفضل الأسعار
                </p>
                 <p className="mt-4 text-lg text-muted-foreground">
                    We offer you the best shipping services
                </p>
                 <p className="mt-1 text-base text-muted-foreground">
                    Ship anywhere worldwide with the best prices
                </p>
            </div>

            <p className="my-8 text-center text-muted-foreground">
              We ship worldwide with Saudi Post (SPL). Find your country and the price by weight range. Rates are shown in SAR and may be updated by SPL. Final charges depend on actual or volumetric weight (whichever is greater).
            </p>

            <div className="space-y-12">
                <Card>
                    <CardContent className="p-0">
                        <ShippingTable data={table2Data} />
                    </CardContent>
                </Card>
                 <Card>
                    <CardContent className="p-0">
                        <ShippingTable data={table1Data} />
                    </CardContent>
                </Card>
            </div>

            <div className="mt-12 space-y-4 text-center text-muted-foreground">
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
                    <li>For shipments above 30 kg, please Request a Quote</li>
                    <li>Volumetric weight = (L × W × H in cm) ÷ 5000</li>
                </ul>
            </div>

             <p className="text-xs text-muted-foreground mt-8 text-center">Last updated: {lastUpdated}</p>
        </div>
    </div>
  );
}
