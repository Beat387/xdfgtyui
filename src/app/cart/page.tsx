"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/data';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  const handleWhatsAppCheckout = () => {
    const header = "New Order from Website:\n======================\n";
    const orderDetails = cart.map(item => 
        `- ${item.name}\n  Grade: ${item.grade}\n  Pack Size: ${item.packSize}\n  Quantity: ${item.quantity}`
    ).join('\n\n');
    const footer = "\n\nPlease provide a quote with shipping options.";
    const message = encodeURIComponent(header + orderDetails + footer);
    const whatsappLink = `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, '')}?text=${message}`;
    window.open(whatsappLink, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-secondary">
            Your Shopping Cart
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-16 border rounded-lg">
            <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground" />
            <p className="mt-4 text-lg text-muted-foreground">Your cart is empty.</p>
            <Button asChild className="mt-6">
              <Link href="/shop">Continue Shopping <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        ) : (
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-4">
                    <div className="relative h-24 w-24 rounded-md overflow-hidden bg-muted">
                       {item.image && (
                        <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                        />
                       )}
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.grade} • {item.packSize}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                        className="w-16 h-9"
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-5 w-5 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                <Button variant="outline" onClick={clearCart}>
                    Clear Cart
                </Button>
                <div className="flex flex-col items-center sm:items-end gap-4">
                    <Button size="lg" onClick={handleWhatsAppCheckout}>
                        Checkout on WhatsApp
                    </Button>
                    <p className="text-sm text-muted-foreground">
                        Shipping and final price will be quoted via WhatsApp.
                    </p>
                </div>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}
