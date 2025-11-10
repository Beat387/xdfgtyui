"use client";

import { siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons";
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
              className="h-14 w-14 rounded-full shadow-lg bg-[#25D366] hover:bg-[#128C7E] text-white"
            >
              <WhatsAppIcon className="h-7 w-7" />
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
