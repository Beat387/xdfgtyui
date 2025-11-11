"use client";

import { siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function WhatsAppButton() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-6 right-6 z-40"
          >
            <Button
              variant="default"
              size="icon"
              className="h-14 w-14 rounded-full shadow-lg bg-transparent hover:bg-transparent p-0 overflow-hidden"
            >
              <Image
                src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgqw535Z7Ejxwznb2EDA7oqUo4EQ7bmdzqe_HY1D5Ca2HC7BzxaZulSpkKNBzaZJgA-JDMjtLgbgYMAZnkq-Ep4BKwQmxQEhfuyGURhjtT0FrnUjLf-3kPGo6R0SBMQGHatbgn534qbqXE-fCFhNfLIZUnRbGTQUkjtmNFLGXxQobf01FluUV0-6uPm_bg/s320/whatsapp-logo_4406163.png"
                alt="WhatsApp"
                width={56}
                height={56}
                className="object-cover"
              />
            </Button>
          </a>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>WhatsApp Us</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
