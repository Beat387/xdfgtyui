import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import type { Product } from "@/lib/data";
import placeholderData from "@/lib/placeholder-images.json";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const { placeholderImages: PlaceHolderImages } = placeholderData;

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const image = PlaceHolderImages.find(p => p.id === product.imageIds[0]);

  return (
    <Link href={`/shop/${product.slug}`} className="group block">
        <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
        <CardHeader className="p-0">
            {image && (
                <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden">
                    <Image
                    src={image.imageUrl}
                    alt={product.name}
                    width={400}
                    height={400}
                    className="object-cover w-full h-full"
                    data-ai-hint={image.imageHint}
                    />
                </div>
            )}
        </CardHeader>
        <CardContent className="p-4 flex-grow">
            <CardTitle className="text-xl font-headline mb-1 group-hover:text-primary transition-colors">{product.name}</CardTitle>
            <CardDescription>{product.benefit}</CardDescription>
            <p className="text-xs text-muted-foreground mt-2">
                We can provide all types of Saudi dates. Contact us for a quote.
            </p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
            <div
            className={cn(
                buttonVariants({ variant: "ghost" }),
                "p-0 h-auto text-primary"
            )}
            >
            View Details <ArrowRight className="ml-2 h-4 w-4" />
            </div>
        </CardFooter>
        </Card>
    </Link>
  );
}
