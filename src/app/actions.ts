"use server";

import { z } from "zod";
import { askQuestion as askQuestionFlow, type AskQuestionInput } from "@/ai/flows/faq-chatbot";

export async function askQuestion(input: AskQuestionInput): Promise<{ answer: string }> {
  try {
    const result = await askQuestionFlow(input);
    return result;
  } catch (error) {
    console.error("Error asking question:", error);
    return { answer: "I am sorry, but I encountered an error. Please try again later." };
  }
}

const wholesaleQuoteSchema = z.object({
  company: z.string().min(2, "Company name is required"),
  country: z.string().min(2, "Country is required"),
  contactEmail: z.string().email("Invalid email address"),
  contactWhatsapp: z.string().optional(),
  varieties: z.array(z.string()).min(1, "Please select at least one variety"),
  quantity: z.coerce.number().min(50, "Minimum order quantity is 50 kg"),
  packaging: z.string(),
  destination: z.string().min(2, "Destination is required"),
  incoterms: z.string(),
  message: z.string().optional(),
});

export type FormState = {
  message: string;
  success: boolean;
};

export async function submitWholesaleQuote(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const parsed = wholesaleQuoteSchema.safeParse({
      company: formData.get("company"),
      country: formData.get("country"),
      contactEmail: formData.get("contactEmail"),
      contactWhatsapp: formData.get("contactWhatsapp"),
      varieties: formData.getAll("varieties"),
      quantity: formData.get("quantity"),
      packaging: formData.get("packaging"),
      destination: formData.get("destination"),
      incoterms: formData.get("incoterms"),
      message: formData.get("message"),
    });

    if (!parsed.success) {
      // Concatenate all error messages
      const errorMessages = parsed.error.issues.map(issue => issue.message).join(', ');
      return {
        message: `Invalid form data: ${errorMessages}`,
        success: false,
      };
    }

    const data = parsed.data;

    // Here you would typically send an email, save to a database, etc.
    // For this example, we'll just log it to the console.
    console.log("New Wholesale Quote Request:", data);

    return {
      message: "Thank you! We’ll reply within 1 business day with pricing and shipping options.",
      success: true,
    };
  } catch (error) {
    console.error("Error submitting quote:", error);
    return {
      message: "An unexpected error occurred. Please try again later.",
      success: false,
    };
  }
}
