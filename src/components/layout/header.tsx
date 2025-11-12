
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Palmtree, ChevronDown, ShoppingCart, ArrowRight } from "lucide-react";

import { siteConfig, navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCart } from "@/context/cart-context";
import { Badge } from "@/components/ui/badge";
import { LoginButton } from "@/components/auth/login-button";

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { cart } = useCart();
  const importantPagesLinks = [
    { title: "Shop", href: "/shop" },
    { title: "Packaging", href: "/packaging" },
    { title: "Worldwide Shipping Rates (SPL)", href: "/shipping-rates" },
    { title: "Our Farm", href: "/our-farm" },
    { title: "Policies", href: "/policies" },
    { title: "Contact", href: "/contact" },
  ];
  const regularNavLinks = navLinks.filter(
    (link) => !importantPagesLinks.some((imp) => imp.href === link.href)
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2" prefetch={true}>
          <Palmtree className="h-6 w-6 text-primary" />
          <span className="font-headline font-bold sm:inline-block">
            {siteConfig.name}
          </span>
        </Link>
        <nav className="hidden md:flex flex-1 items-center gap-6 text-sm font-medium">
          {regularNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "transition-colors hover:text-primary",
                pathname === link.href ? "text-foreground font-semibold" : "text-foreground/60"
              )}
              prefetch={true}
            >
              {link.title}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-1 text-sm font-medium text-foreground/60 hover:text-primary px-0">
                More
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {importantPagesLinks.map((link) => (
                 <DropdownMenuItem key={link.href} asChild>
                    <Link
                    href={link.href}
                    className={cn(
                        "transition-colors hover:text-primary w-full justify-start",
                        pathname === link.href ? "text-foreground font-semibold" : "text-foreground/60"
                    )}
                    prefetch={true}
                    >
                    {link.title}
                    </Link>
              </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
            <LoginButton />
            <Button asChild variant="ghost" size="icon" className="relative">
                <Link href="/cart" prefetch={true}>
                    <ShoppingCart className="h-5 w-5" />
                    {cart.length > 0 && (
                        <Badge
                        variant="destructive"
                        className="absolute -right-2 -top-2 h-5 w-5 justify-center rounded-full p-0"
                        >
                        {cart.length}
                        </Badge>
                    )}
                    <span className="sr-only">Shopping Cart</span>
                </Link>
            </Button>
           <Button asChild className="hidden md:inline-flex">
              <Link href="/shop" prefetch={true}>Shop <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
               <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              <Link href="/" className="mb-8 flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
                <Palmtree className="h-6 w-6 text-primary mr-2" />
                <span className="font-bold">{siteConfig.name}</span>
              </Link>
              <div className="flex flex-col space-y-3">
                {[...regularNavLinks, ...importantPagesLinks].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                        "text-lg",
                        pathname === link.href ? "text-primary font-semibold" : "text-muted-foreground"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                    prefetch={true}
                  >
                    {link.title}
                  </Link>
                ))}
              </div>
               <Button asChild className="mt-8 w-full" onClick={() => setIsMobileMenuOpen(false)}>
                <Link href="/contact" prefetch={true}>Contact Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
