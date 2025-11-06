import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { policies } from "@/lib/data";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Policies',
  description: 'Read our company policies, including Terms of Use, Privacy Policy, Shipping, Returns, Payments, and Quality Terms for Alharby Dates Farm.',
};


export default function PoliciesPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-accent">
            Our Policies
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Important information about using our services and purchasing our products.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {policies.map((policy, index) => (
            <AccordionItem value={`item-${index}`} key={policy.title}>
              <AccordionTrigger className="text-xl font-headline text-left">{policy.title}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                {policy.content.split('•').map((item, i) => (
                  <p key={i} className={policy.content.includes('•') ? 'mb-2' : ''}>{item.trim()}</p>
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
