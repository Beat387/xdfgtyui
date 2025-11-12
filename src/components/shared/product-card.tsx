import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/data";
import placeholderData from "@/lib/placeholder-images.json";
import { ArrowRight } from "lucide-react";

const { placeholderImages: PlaceHolderImages } = placeholderData;

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const image = PlaceHolderImages.find(p => p.id === product.imageIds[0]);

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/shop/${product.slug}`} className="block">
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
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-xl font-headline mb-1">
          <Link href={`/shop/${product.slug}`} className="hover:text-primary transition-colors">{product.name}</Link>
        </CardTitle>
        <CardDescription>{product.benefit}</CardDescription>
        <p className="text-xs text-muted-foreground mt-2">
            We can provide all types of Saudi dates. Contact us for a quote.
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild variant="ghost" className="p-0 h-auto text-primary hover:text-primary">
          <Link href={`/shop/${product.slug}`}>
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

    