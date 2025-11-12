
'use client';

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type Product, siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";

type PlaceholderImage = {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
};

interface ProductDetailsClientProps {
  product: Product;
  images: PlaceholderImage[];
}

export function ProductDetailsClient({ product, images }: ProductDetailsClientProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const [selectedGrade, setSelectedGrade] = useState<string>(product.grades[0]);
  const [selectedPackSize, setSelectedPackSize] = useState<string>(product.packSizes[0]);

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
            <Link href="/contact">Contact for Quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
        <Button size="lg" asChild variant="default" className="bg-transparent hover:bg-transparent p-0">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-md">
                <Image src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgqw535Z7Ejxwznb2EDA7oqUo4EQ7bmdzqe_HY1D5Ca2HC7BzxaZulSpkKNBzaZJgA-JDMjtLgbgYMAZnkq-Ep4BKwQmxQEhfuyGURhjtT0FrnUjLf-3kPGo6R0SBMQGHatbgn534qbqXE-fCFhNfLIZUnRbGTQUkjtmNFLGXxQobf01FluUV0-6uPm_bg/s320/whatsapp-logo_4406163.png" alt="WhatsApp" width={20} height={20} />
            WhatsApp
            </a>
        </Button>
        </div>
    </div>
  );
}
