
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import placeholderData from '@/lib/placeholder-images.json';
import { products, whyChooseUs, packagingOptions, pricing, siteConfig } from '@/lib/data';
import { ProductCard } from '@/components/shared/product-card';
import type { Metadata } from 'next';
import { Download, ArrowRight } from 'lucide-react';

const { placeholderImages: PlaceHolderImages } = placeholderData;

export const metadata: Metadata = {
  title: 'Alharby Dates Farm | Premium Madinah Dates — Ajwa, Safawi, Sukkary',
  description: 'Premium Saudi dates from Madinah. Ajwa, Safawi, Sukkary Muftal & Rutab. USD pricing, export‑grade quality, MOQ 50 kg. Request a wholesale quote or WhatsApp us.',
};

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-farm');
  const farmBannerImage = PlaceHolderImages.find(p => p.id === 'farm-banner');
  const whatsappLink = `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, '')}`;
  const emailLink = `mailto:${siteConfig.contact.email}`;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-slate-900/50" />
        <div className="relative h-full flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold !leading-tight tracking-tight">
            Premium Madinah Dates
            <br />
            <span className="text-primary">Farm-Direct • Export-Grade</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200">
            Sourced from the blessed land of Madinah, we deliver the finest quality dates worldwide.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="font-bold text-base">
              <Link href="/shop">Shop Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-bold text-base">
              <Link href="/contact">Contact Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Varieties Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary">Our Finest Varieties</h2>
            <p className="mt-2 text-lg text-muted-foreground">Handpicked for exceptional quality and taste.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {products.slice(0, 5).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 lg:py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Why Choose Alharby Dates?</h2>
            <p className="mt-2 text-lg text-secondary-foreground/80">
              Your trusted partner for premium, export-quality dates.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {whyChooseUs.map((feature, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="bg-primary/20 rounded-full p-4 mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-bold">{feature.title}</h3>
                <p className="mt-1 text-secondary-foreground/80">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging Options */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-accent">Flexible Packaging Solutions</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              From retail-ready pouches to bulk cartons and private labeling.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {packagingOptions.map((option) => {
              const image = PlaceHolderImages.find(p => p.id === option.imageId);
              return (
              <Card key={option.title} className="overflow-hidden">
                {image && (
                  <div className="aspect-w-16 aspect-h-9">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline">{option.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{option.description}</p>
                </CardContent>
              </Card>
            )})}
          </div>
        </div>
      </section>
      
      {/* Price Snapshot */}
       <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary">Price Snapshot (USD/kg)</h2>
                 <p className="mt-2 text-lg text-muted-foreground">Competitive pricing for premium quality. Full price list available.</p>
            </div>
            <Card className="max-w-4xl mx-auto">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="font-bold">Variety</TableHead>
                                <TableHead className="text-right font-bold">Grade 1</TableHead>
                                <TableHead className="text-right font-bold">Grade 2</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pricing.slice(0, 4).map((item) => (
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
            <div className="text-center mt-6 text-sm text-muted-foreground">
                <p>VAT 15% applies to KSA deliveries • Shipping quoted separately • MOQ 50 kg for wholesale.</p>
                <Button asChild variant="link" className="text-primary mt-2">
                    <Link href="/pricing">View Full Price List <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </div>
        </div>
    </section>

    {/* Catalogue Downloader */}
    <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary">Download Our Catalogue</h2>
                <p className="mt-2 text-lg text-muted-foreground">Get our full product catalogue in your preferred language.</p>
            </div>
            <div className="flex justify-center gap-4">
                <Button asChild size="lg">
                    <a href="https://drive.google.com/file/d/1S0DOJ8sB6nHhj5VxBooPS5z4wZp9gob8/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
                        <Download className="mr-2 h-5 w-5" />
                        Download (English)
                    </a>
                </Button>
                <Button asChild size="lg" variant="secondary">
                     <a href="https://drive.google.com/file/d/1PmqbhyqqqPsA7LvJjUM965VwkWMI0ab7/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                        <Download className="mr-2 h-5 w-5" />
                        Download (Urdu)
                    </a>
                </Button>
            </div>
        </div>
    </section>


      {/* Farm Banner */}
      <section className="relative h-64 bg-gray-800">
        {farmBannerImage && (
          <Image
            src={farmBannerImage.imageUrl}
            alt={farmBannerImage.description}
            fill
            className="object-cover"
            data-ai-hint={farmBannerImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-secondary/70" />
        <div className="relative h-full flex items-center justify-center">
          <h3 className="text-3xl md:text-4xl font-headline font-bold text-white">
            From Madinah, Saudi Arabia
          </h3>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-primary">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-around items-center text-center md:text-left gap-6">
            <div className="text-primary-foreground">
              <h3 className="text-2xl font-headline font-bold">Have a Question?</h3>
              <p className="text-primary-foreground/80">We're here to help. Contact us for any inquiries.</p>
            </div>
            <div className="flex gap-4">
              <Button asChild variant="secondary">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  WhatsApp Us
                </a>
              </Button>
              <Button asChild variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href={emailLink}>
                  Email Us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
