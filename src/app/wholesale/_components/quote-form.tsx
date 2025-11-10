"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { products, incoterms } from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitWholesaleQuote, type FormState } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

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

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full">
            {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Request Quote
        </Button>
    );
}

export function QuoteForm() {
  const [state, formAction] = useFormState<FormState, FormData>(submitWholesaleQuote, {
    message: "",
    success: false,
  });

  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<z.infer<typeof wholesaleQuoteSchema>>({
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
      message: "",
    },
  });

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? "Success!" : "Error",
        description: state.message,
        variant: state.success ? "default" : "destructive",
      });
      if (state.success) {
        form.reset();
        formRef.current?.reset();
      }
    }
  }, [state, toast, form]);

  return (
    <Card>
      <CardContent className="p-6 md:p-8">
        <form ref={formRef} action={formAction} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="company">Company</label>
                    <Input id="company" name="company" placeholder="Your Company Name" required />
                </div>
                <div className="space-y-2">
                    <label htmlFor="country">Country</label>
                    <Input id="country" name="country" placeholder="Your Country" required />
                </div>
                <div className="space-y-2">
                    <label htmlFor="contactEmail">Contact Email</label>
                    <Input id="contactEmail" name="contactEmail" type="email" placeholder="your@email.com" required />
                </div>
                <div className="space-y-2">
                    <label htmlFor="contactWhatsapp">Contact WhatsApp (Optional)</label>
                    <Input id="contactWhatsapp" name="contactWhatsapp" placeholder="+1234567890" />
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
                            <Checkbox id={`${product.slug}-${grade}`} name="varieties" value={`${product.name} - ${grade}`}/>
                            <label htmlFor={`${product.slug}-${grade}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                {grade}
                            </label>
                        </div>
                      ))}
                    </div>
                  ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="quantity">Quantity (kg)</label>
                    <Input id="quantity" name="quantity" type="number" min="50" defaultValue="50" required />
                    <p className="text-sm text-muted-foreground">MOQ is 50 kg.</p>
                </div>
                 <div className="space-y-2">
                    <label htmlFor="packaging">Packaging</label>
                    <Select name="packaging" defaultValue="5 kg carton">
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
                    <Input id="destination" name="destination" placeholder="e.g., Port of New York" required />
                </div>
                <div className="space-y-2">
                    <label htmlFor="incoterms">Incoterms</label>
                    <Select name="incoterms" defaultValue="FOB">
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
                <Textarea id="message" name="message" placeholder="Include any special requests, or describe your private label needs here. You can also mention if you want to upload a logo."/>
                <p className="text-sm text-muted-foreground">We'll contact you for logo files if needed.</p>
            </div>
            
            <SubmitButton />
             {state.success && (
                <p className="text-sm font-medium text-green-600">{state.message}</p>
            )}
             {!state.success && state.message &&(
                <p className="text-sm font-medium text-destructive">{state.message}</p>
            )}
        </form>
      </CardContent>
    </Card>
  );
}
