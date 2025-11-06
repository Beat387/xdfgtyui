import Link from "next/link";
import { Palmtree } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/data";
import { FacebookIcon, TiktokIcon } from "@/components/icons";

export function Footer() {
  const policyLinks = navLinks.filter(link => link.title === "Policies");

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Palmtree className="h-8 w-8 text-primary" />
              <span className="text-xl font-headline font-bold">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-sm text-secondary-foreground/70">
              Premium farm-direct dates from Madinah, Saudi Arabia.
            </p>
            <div className="flex space-x-4 mt-4">
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground/70 hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="h-6 w-6" />
              </a>
              <a
                href={siteConfig.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground/70 hover:text-primary transition-colors"
                aria-label="TikTok"
              >
                <TiktokIcon className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
                {policyLinks.map((link) => (
                    <li key={link.href}>
                        <Link
                        href={link.href}
                        className="text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
                        >
                        {link.title}
                        </Link>
                    </li>
                ))}
              <li>
                  <Link
                    href="/contact"
                    className="text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    Contact Us
                  </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
                  className="hover:text-primary transition-colors"
                >
                  {siteConfig.contact.whatsapp} (WhatsApp)
                </a>
              </li>
              <li>Madinah, Saudi Arabia</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-secondary-foreground/20 pt-8 text-center text-sm text-secondary-foreground/70">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
