
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products, siteConfig } from "@/lib/data";
import placeholderData from "@/lib/placeholder-images.json";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Package, Thermometer, ShieldCheck, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { ProductDetailsClient } from "./_components/product-details-client";

const { placeholderImages: PlaceHolderImages } = placeholderData;

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const images = product.imageIds.map(id => PlaceHolderImages.find((p) => p.id === id)).filter(Boolean);

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div>
          <Carousel className="w-full">
            <CarouselContent>
              {images.map((image, index) => (
                image && (
                  <CarouselItem key={index}>
                    <div className="aspect-square relative rounded-lg overflow-hidden border shadow-sm">
                      <Image
                          src={image.imageUrl}
                          alt={`${product.name} image ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          data-ai-hint={image.imageHint}
                      />
                    </div>
                  </CarouselItem>
                )
              ))}
            </CarouselContent>
            {images.length > 1 && (
                <>
                    <CarouselPrevious className="left-2" />
                    <CarouselNext className="right-2" />
                </>
            )}
          </Carousel>
           <div className="mt-4 flex gap-2">
                <Badge variant="secondary">Farm-Direct</Badge>
                <Badge variant="secondary">Export-Ready</Badge>
                <Badge variant="secondary">USD Pricing</Badge>
            </div>
        </div>

        <ProductDetailsClient product={product} images={images as any} />

      </div>

      <Tabs defaultValue="details" className="mt-16">
        <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="storage">Storage & Shelf Life</TabsTrigger>
          <TabsTrigger value="packaging">Packaging</TabsTrigger>
          <TabsTrigger value="wholesale">Wholesale</TabsTrigger>
        </TabsList>
        <TabsContent value="details" className="mt-6 max-w-4xl mx-auto">
            <Card>
                <CardContent className="p-6 text-base">
                    <p>{product.shortDescription}</p>
                    <ul className="mt-4 space-y-2">
                        <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> 100% Natural, no additives.</li>
                        <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Sourced directly from our farms in Madinah region.</li>
                        <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Handpicked and sorted to ensure highest quality.</li>
                    </ul>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="storage" className="mt-6 max-w-4xl mx-auto">
            <Card>
                 <CardContent className="p-6 space-y-4">
                    <p><Thermometer className="inline h-5 w-5 text-primary mr-2"/>Store in a cool, dry place away from direct sunlight for a shelf life of up to 12 months.</p>
                    {product.slug.includes('rutab') && <p className="font-semibold text-primary"><Package className="inline h-5 w-5 mr-2" />Sukkary Rutab is a fresh date and must be refrigerated (0-5°C) to maintain its quality and softness.</p>}
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="packaging" className="mt-6 max-w-4xl mx-auto">
            <Card>
                 <CardContent className="p-6 space-y-4">
                    <p><Package className="inline h-5 w-5 text-primary mr-2"/>We can pack as per your request—retail, bulk, or private label. We offer a range of professional packaging solutions designed to preserve freshness and meet your market requirements.</p>
                    <p>Visit our <Link href="/packaging" className="text-primary underline">Packaging Solutions</Link> page for more details.</p>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="wholesale" className="mt-6 max-w-4xl mx-auto">
            <Card>
                 <CardContent className="p-6 space-y-4">
                    <p><ShieldCheck className="inline h-5 w-5 text-primary mr-2"/>The Minimum Order Quantity (MOQ) is 50 kg.</p>
                    <p>For larger volumes and business inquiries, please <Link href="/wholesale" className="text-primary underline">request a wholesale quote</Link>.</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
