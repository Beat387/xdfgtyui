
'use client';

import { useState, use } from "react";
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
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"


const { placeholderImages: PlaceHolderImages } = placeholderData;

function ProductDetails({ slug }: { slug: string }) {
  const product = products.find((p) => p.slug === slug);
  
  if (!product) {
    notFound();
  }
  
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [selectedGrade, setSelectedGrade] = useState<string>(product.grades[0]);
  const [selectedPackSize, setSelectedPackSize] = useState<string>(product.packSizes[0]);

  const images = product.imageIds.map(id => PlaceHolderImages.find((p) => p.id === id)).filter(Boolean);
  const whatsappLink = `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}?text=I'm interested in ${product.name} dates.`;

  const handleAddToCart = () => {
    const cartItemImage = images.length > 0 ? images[0] : undefined;
    addToCart({
      id: `${product.slug}-${selectedGrade}-${selectedPackSize}`,
      name: product.name,
      grade: selectedGrade,
      packSize: selectedPackSize,
      quantity: 1,
      image: cartItemImage?.imageUrl,
    });
    toast({
      title: "Added to cart",
      description: `${product.name} (${selectedGrade}, ${selectedPackSize}) has been added to your cart.`,
    });
  };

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
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
           <div className="mt-4 flex gap-2">
                <Badge variant="secondary">Farm-Direct</Badge>
                <Badge variant="secondary">Export-Ready</Badge>
                <Badge variant="secondary">USD Pricing</Badge>
            </div>
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-headline font-bold">{product.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{product.description}</p>
          
          <div className="mt-8">
            <h3 className="font-semibold mb-2">Grade</h3>
            <div className="flex gap-2">
                {product.grades.map(grade => (
                    <Button 
                        key={grade} 
                        variant={selectedGrade === grade ? "default" : "outline"}
                        onClick={() => setSelectedGrade(grade)}
                        className={cn(selectedGrade === grade ? "ring-2 ring-primary ring-offset-2" : "")}
                    >
                        {grade}
                    </Button>
                ))}
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Pack Size</h3>
            <div className="flex flex-wrap gap-2">
                {product.packSizes.map(size => (
                    <Button 
                        key={size}
                        variant={selectedPackSize === size ? "default" : "outline"}
                        onClick={() => setSelectedPackSize(size)}
                        className={cn(selectedPackSize === size ? "ring-2 ring-primary ring-offset-2" : "")}
                    >
                        {size}
                    </Button>
                ))}
                 <Button 
                    variant={selectedPackSize === 'Custom' ? "default" : "outline"}
                    onClick={() => setSelectedPackSize('Custom')}
                    className={cn(selectedPackSize === 'Custom' ? "ring-2 ring-primary ring-offset-2" : "")}
                 >
                    Custom
                </Button>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button size="lg" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" asChild variant="secondary">
              <Link href="/wholesale">Request Wholesale Quote</Link>
            </Button>
            <Button size="lg" asChild variant="default" className="bg-transparent hover:bg-transparent p-0">
               <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-md">
                 <Image src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgqw535Z7Ejxwznb2EDA7oqUo4EQ7bmdzqe_HY1D5Ca2HC7BzxaZulSpkKNBzaZJgA-JDMjtLgbgYMAZnkq-Ep4BKwQmxQEhfuyGURhjtT0FrnUjLf-3kPGo6R0SBMQGHatbgn534qbqXE-fCFhNfLIZUnRbGTQUkjtmNFLGXxQobf01FluUV0-6uPm_bg/s320/whatsapp-logo_4406163.png" alt="WhatsApp" width={20} height={20} />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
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


export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  // The 'use' hook should be called at the top level of the component.
  const resolvedParams = use(params);
  
  // Now that the promise is resolved, we can render the component that needs the slug.
  // We check if slug exists to avoid passing undefined.
  if (!resolvedParams.slug) {
    // This could happen if the params are unexpectedly empty.
    // You might want to handle this case, e.g., by showing a loading state or an error.
    return notFound();
  }
  
  return <ProductDetails slug={resolvedParams.slug} />;
}
