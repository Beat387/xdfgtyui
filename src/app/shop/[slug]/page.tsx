
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";
import placeholderData from "@/lib/placeholder-images.json";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Package, Thermometer, ShieldCheck, ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { ProductDetailsClient } from "./_components/product-details-client";

const { placeholderImages: PlaceHolderImages } = placeholderData;

type PlaceholderImage = {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
};

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const images = product.imageIds.map(id => PlaceHolderImages.find((p) => p.id === id)).filter(Boolean) as PlaceholderImage[];

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div>
          {images.length > 0 && (
            <Carousel className="w-full">
              <CarouselContent>
                {images.map((image, index) => (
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
                ))}
              </CarouselContent>
              {images.length > 1 && (
                  <>
                      <CarouselPrevious className="left-2" />
                      <CarouselNext className="right-2" />
                  </>
              )}
            </Carousel>
          )}
           <div className="mt-4 flex gap-2">
                <Badge variant="secondary">Farm-Direct</Badge>
                <Badge variant="secondary">Export-Ready</Badge>
                <Badge variant="secondary">USD Pricing</Badge>
            </div>
        </div>

        <ProductDetailsClient product={product} images={images} />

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
                    <p>Visit our <Link href="/packaging" className="text-primary underline" prefetch={true}>Packaging Solutions <ArrowRight className="inline h-4 w-4" /></Link> page for more details.</p>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="wholesale" className="mt-6 max-w-4xl mx-auto">
            <Card>
                 <CardContent className="p-6 space-y-4">
                    <p><ShieldCheck className="inline h-5 w-5 text-primary mr-2"/>The Minimum Order Quantity (MOQ) is 50 kg.</p>
                    <p>For larger volumes and business inquiries, please <Link href="/contact" className="text-primary underline" prefetch={true}>contact us for a quote <ArrowRight className="inline h-4 w-4" /></Link>.</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
