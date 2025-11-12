import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { packagingOptions } from '@/lib/data';
import placeholderData from '@/lib/placeholder-images.json';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';

const { placeholderImages: PlaceHolderImages } = placeholderData;

export const metadata: Metadata = {
  title: 'Packaging Solutions',
  description: 'Explore our packaging options, from retail pouches (1kg, 500g, 250g) and bulk cartons (5kg, 10kg) to fully customized private label solutions for your brand.',
};

export default function PackagingPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-accent">Packaging That Suits Your Needs</h1>
          <p className="mt-3 max-w-3xl mx-auto text-lg text-muted-foreground">
            We offer a range of professional packaging solutions designed to preserve freshness and meet your market requirements. We can pack as per your request.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packagingOptions.map((option) => {
            const image = PlaceHolderImages.find(p => p.id === option.imageId);
            return (
              <Card key={option.title} className="overflow-hidden flex flex-col">
                {image && (
                  <div className="relative aspect-h-3 aspect-w-4">
                    <Image
                      src={image.imageUrl}
                      alt={option.title}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">{option.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{option.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-16 text-center bg-muted p-8 rounded-lg">
          <h2 className="text-2xl font-headline font-bold">Have a Custom Request?</h2>
          <p className="mt-2 text-muted-foreground">
            We specialize in private labeling and custom packaging. Let's create the perfect solution for your brand.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/contact">Contact Us For a Quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
