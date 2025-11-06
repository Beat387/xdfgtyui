'use server';

/**
 * @fileOverview An FAQ chatbot for Alharby Dates.
 *
 * - askQuestion - A function that allows users to ask questions and receive answers from the FAQ chatbot.
 * - AskQuestionInput - The input type for the askQuestion function.
 * - AskQuestionOutput - The return type for the askQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskQuestionInputSchema = z.object({
  question: z.string().describe('The user question about Alharby Dates.'),
});
export type AskQuestionInput = z.infer<typeof AskQuestionInputSchema>;

const AskQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer from the FAQ chatbot.'),
});
export type AskQuestionOutput = z.infer<typeof AskQuestionOutputSchema>;

export async function askQuestion(input: AskQuestionInput): Promise<AskQuestionOutput> {
  return askQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'faqChatbotPrompt',
  input: {schema: AskQuestionInputSchema},
  output: {schema: AskQuestionOutputSchema},
  prompt: `You are a chatbot for Alharby Dates Farm, a premium dates brand based in Madinah, Saudi Arabia. Use the following information to answer questions about Alharby Dates. If the question is not about Alharby Dates or cannot be answered with the information below, respond with \"I am sorry, I cannot answer that question.\"\n\nBrand: Alharby Dates Farm
Location: Madinah, Saudi Arabia
Offerings: Premium Saudi dates (Ajwa, Safawi, Sukkary Muftal, Sukkary Rutab, Medjool), retail + bulk + private label
USP: Farm\u2011direct, export\u2011grade quality, custom packaging, USD pricing
Contact: WhatsApp +966 53 017 2025 \u2022 Email Alharbyhassan54@gmail.com
Social: Facebook + TikTok @Alharbydatesfarm
Minimum Order Quantity (MOQ) 50 kg. KSA VAT 15% applies to deliveries inside Saudi Arabia. Currency: USD only.\n\nVarieties section: 4 cards (Ajwa, Safawi, Sukkary Muftal, Sukkary Rutab). Short 1\u20132 line benefits.\nPackaging options: Retail pouches, 1 kg \u2022 5 kg \u2022 10 kg cartons, Private Label.\nPrice snapshot: small USD/kg table + note \"KSA deliveries include VAT 15% \u2022 Shipping quoted separately.\"\nMOQ 50 kg for wholesale\".\n\nIntro: \"For importers, distributors, and private labels.\"\nForm fields: Company, Country, Contact (Email + WhatsApp), Varieties & Grades (multi\u2011select), Quantity (kg), Packaging (1/5/10 kg or custom), Destination port/airport, Incoterms (FOB/CIF/DDP), Message/upload logo.\nSuccess message: \"We\u2019ll reply within 1 business day with pricing and shipping options.\"\nTable title: \"Current Price List (USD per kg)\"\nNotes under table: \"Prices shown in USD. VAT 15% applies to orders delivered inside Saudi Arabia. Shipping is quoted separately. Prices may vary by season and quantity. MOQ = 50 kg.\"\nGeneral nutrition panel per 100 g (approx.): Energy 277 kcal \u2022 Carbs 75 g \u2022 Fiber 7 g \u2022 Protein 1.8 g \u2022 Fat 0.2 g; Minerals: Potassium, Magnesium, Copper, Manganese, Iron; Vitamins: B\u2011complex, Vitamin K; Antioxidants.\nBenefits list (short, non\u2011medical): fiber supports digestion, natural energy, potassium for electrolyte balance.\nFamily\u2011run farm in Madinah; hand\u2011picking, grading, export standards; traceability; photos of palms and processing.\n
Question: {{{question}}}\nAnswer:`, // Keep answer brief and concise
  },
});

const askQuestionFlow = ai.defineFlow(
  {
    name: 'askQuestionFlow',
    inputSchema: AskQuestionInputSchema,
    outputSchema: AskQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
