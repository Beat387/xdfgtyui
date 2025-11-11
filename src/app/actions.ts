
"use server";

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
