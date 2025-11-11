
"use client";

import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { products, incoterms, siteConfig } from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import Image from "next/image";

const wholesaleQuoteSchema = z.object({
  company: z.string().min(2, "Company name is required"),
  country: z.string().min(2, "Country is required"),
  contactEmail: z.string().email("Invalid email address"),
  contactWhatsapp: z.string().optional(),
  varieties: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one item.",
  }),
  quantity: z.coerce.number().min(50, "Minimum order quantity is 50 kg"),
  packaging: z.string(),
  destination: z.string().min(2, "Destination port/airport is required"),
  incoterms: z.string(),
  message: z.string().optional(),
});

type QuoteFormData = z.infer<typeof wholesaleQuoteSchema>;


export function QuoteForm() {
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);

    const { register, handleSubmit, formState: { errors }, reset } = useForm<QuoteFormData>({
        resolver: zodResolver(wholesaleQuoteSchema),
        defaultValues: {
          company: "",
          country: "",
          contactEmail: "",
          contactWhatsapp: "",
          varieties: [],
          quantity: 50,
          packaging: "5 kg carton",
          incoterms: "FOB",
          destination: "",
          message: "",
        },
    });

    const onSubmit = (data: QuoteFormData) => {
        try {
            const header = "New Wholesale Quote Request:\n==========================\n";
            const details = [
                `Company: ${data.company}`,
                `Country: ${data.country}`,
                `Email: ${data.contactEmail}`,
                data.contactWhatsapp ? `WhatsApp: ${data.contactWhatsapp}` : null,
                `\nVarieties & Grades:\n- ${data.varieties.join('\n- ')}`,
                `\nTotal Quantity: ${data.quantity} kg`,
                `Packaging: ${data.packaging}`,
                `Destination: ${data.destination}`,
                `Incoterms: ${data.incoterms}`,
                data.message ? `\nMessage: ${data.message}` : null,
            ].filter(Boolean).join('\n');

            const footer = "\n\nPlease provide a quote with shipping options.";
            const message = encodeURIComponent(header + details + footer);
            const whatsappLink = `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, '')}?text=${message}`;

            window.open(whatsappLink, '_blank');

            toast({
                title: "Quote Request Prepared",
                description: "Please send the pre-filled message in WhatsApp.",
            });

            reset();
            formRef.current?.reset();

        } catch (e: any) {
             toast({
                title: "Error",
                description: "Could not generate WhatsApp message. Please try again.",
                variant: "destructive",
            });
            console.error(e);
        }
    };

  return (
    <Card>
      <CardContent className="p-6 md:p-8">
        <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="company">Company</label>
                    <Input id="company" {...register("company")} placeholder="Your Company Name" />
                    {errors.company && <p className="text-sm text-destructive">{errors.company.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="country">Country</label>
                    <Input id="country" {...register("country")} placeholder="Your Country" />
                     {errors.country && <p className="text-sm text-destructive">{errors.country.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="contactEmail">Contact Email</label>
                    <Input id="contactEmail" type="email" {...register("contactEmail")} placeholder="your@email.com" />
                    {errors.contactEmail && <p className="text-sm text-destructive">{errors.contactEmail.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="contactWhatsapp">Contact WhatsApp (Optional)</label>
                    <Input id="contactWhatsapp" {...register("contactWhatsapp")} placeholder="+1234567890" />
                </div>
            </div>

            <div className="space-y-4">
              <label>Varieties & Grades</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-md border p-4">
                  {products.map((product) => (
                    <div key={product.slug} className="space-y-2">
                      <span className="font-semibold text-sm">{product.name}</span>
                      {product.grades.map(grade => (
                        <div key={`${product.slug}-${grade}`} className="flex items-center space-x-2">
                            <Checkbox id={`${product.slug}-${grade}`} value={`${product.name} - ${grade}`} {...register("varieties")} />
                            <label htmlFor={`${product.slug}-${grade}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                {grade}
                            </label>
                        </div>
                      ))}
                    </div>
                  ))}
              </div>
               {errors.varieties && <p className="text-sm text-destructive">{errors.varieties.message}</p>}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="quantity">Quantity (kg)</label>
                    <Input id="quantity" type="number" min="50" {...register("quantity")} />
                    {errors.quantity ? (
                         <p className="text-sm text-destructive">{errors.quantity.message}</p>
                    ) : (
                        <p className="text-sm text-muted-foreground">MOQ is 50 kg.</p>
                    )}
                </div>
                 <div className="space-y-2">
                    <label htmlFor="packaging">Packaging</label>
                    <Select defaultValue="5 kg carton" onValueChange={(value) => form.setValue('packaging', value)}>
                        <SelectTrigger id="packaging">
                            <SelectValue placeholder="Select packaging" />
                        </SelectTrigger>
                        <SelectContent>
                             <SelectItem value="1 kg pouch">1 kg pouch</SelectItem>
                             <SelectItem value="5 kg carton">5 kg carton</SelectItem>
                             <SelectItem value="10 kg carton">10 kg carton</SelectItem>
                             <SelectItem value="Custom">Custom</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <label htmlFor="destination">Destination Port/Airport</label>
                    <Input id="destination" {...register("destination")} placeholder="e.g., Port of New York" />
                     {errors.destination && <p className="text-sm text-destructive">{errors.destination.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="incoterms">Incoterms</label>
                     <Select defaultValue="FOB" onValueChange={(value) => form.setValue('incoterms', value)}>
                        <SelectTrigger id="incoterms">
                            <SelectValue placeholder="Select Incoterms" />
                        </Trigger>
                        <SelectContent>
                            {incoterms.map(term => <SelectItem key={term} value={term}>{term}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="message">Message / Upload Logo</label>
                <Textarea id="message" {...register("message")} placeholder="Include any special requests, or describe your private label needs here. You can also mention if you want to upload a logo."/>
                <p className="text-sm text-muted-foreground">We'll contact you for logo files if needed.</p>
            </div>
            
            <Button type="submit" className="w-full flex items-center gap-2">
                <Image src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgqw535Z7Ejxwznb2EDA7oqUo4EQ7bmdzqe_HY1D5Ca2HC7BzxaZulSpkKNBzaZJgA-JDMjtLgbgYMAZnkq-Ep4BKwQmxQEhfuyGURhjtT0FrnUjLf-3kPGo6R0SBMQGHatbgn534qbqXE-fCFhNfLIZUnRbGTQUkjtmNFLGXxQobf01FluUV0-6uPm_bg/s320/whatsapp-logo_4406163.png" alt="WhatsApp" width={20} height={20} />
                Request Quote on WhatsApp
            </Button>
        </form>
      </CardContent>
    </Card>
  );
}