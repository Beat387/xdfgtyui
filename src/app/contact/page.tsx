import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { siteConfig } from '@/lib/data';
import { Mail, MapPin, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Alharby Dates Farm via WhatsApp, email, or visit us in Madinah, Saudi Arabia. We look forward to hearing from you.',
};

export default function ContactPage() {
  const whatsappLink = `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, '')}`;
  const emailLink = `mailto:${siteConfig.contact.email}`;

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-secondary">Get In Touch</h1>
          <p className="mt-3 text-lg text-muted-foreground">
            We're here to help. Whether you have a question about our products or a wholesale inquiry, please feel free to reach out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                        <Image src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgqw535Z7Ejxwznb2EDA7oqUo4EQ7bmdzqe_HY1D5Ca2HC7BzxaZulSpkKNBzaZJgA-JDMjtLgbgYMAZnkq-Ep4BKwQmxQEhfuyGURhjtT0FrnUjLf-3kPGo6R0SBMQGHatbgn534qbqXE-fCFhNfLIZUnRbGTQUkjtmNFLGXxQobf01FluUV0-6uPm_bg/s320/whatsapp-logo_4406163.png" alt="WhatsApp" width={32} height={32} />
                        <div>
                            <h3 className="font-semibold">WhatsApp</h3>
                            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                {siteConfig.contact.whatsapp}
                            </a>
                        </div>
                    </div>
                     <div className="flex items-center gap-4">
                        <Mail className="h-8 w-8 text-primary" />
                        <div>
                            <h3 className="font-semibold">Email</h3>
                            <a href={emailLink} className="text-muted-foreground hover:text-primary transition-colors">
                                {siteConfig.contact.email}
                            </a>
                        </div>
                    </div>
                     <div className="flex items-center gap-4">
                        <MapPin className="h-8 w-8 text-primary" />
                        <div>
                            <h3 className="font-semibold">Location</h3>
                            <p className="text-muted-foreground">
                                Madinah, Saudi Arabia
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

             <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="font-headline">Business Hours</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-center text-center">
                    <p className="text-lg text-muted-foreground">We typically respond to all inquiries within <strong>1 business day</strong>.</p>
                     <Button asChild size="lg" className="mt-6">
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">Message Us on WhatsApp <ArrowRight className="ml-2 h-4 w-4" /></a>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
