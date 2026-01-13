'use server';

/**
 * @fileOverview Provides a personal AI assistant for nutrition-related questions.
 *
 * - nutritionAssistant - A function that takes a user's question and returns an informative response.
 * - NutritionAssistantInput - The input type for the nutritionAssistant function.
 * - NutritionAssistantOutput - The return type for the nutritionAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NutritionAssistantInputSchema = z.object({
  message: z.string().describe('The user question about nutrition.'),
});
export type NutritionAssistantInput = z.infer<typeof NutritionAssistantInputSchema>;

const NutritionAssistantOutputSchema = z.string().describe('The AI assistant response to the user question.');
export type NutritionAssistantOutput = z.infer<typeof NutritionAssistantOutputSchema>;

export async function nutritionAssistant(input: NutritionAssistantInput): Promise<NutritionAssistantOutput> {
  return nutritionAssistantFlow(input);
}

const nutritionAssistantPrompt = ai.definePrompt({
  name: 'nutritionAssistantPrompt',
  input: {schema: NutritionAssistantInputSchema},
  output: {schema: NutritionAssistantOutputSchema},
  prompt: `You are a personal AI assistant providing information about nutrition.

  Respond to the user question about nutrition in a helpful and informative way.

  Question: {{{message}}}`,
});

const nutritionAssistantFlow = ai.defineFlow(
  {
    name: 'nutritionAssistantFlow',
    inputSchema: NutritionAssistantInputSchema,
    outputSchema: NutritionAssistantOutputSchema,
  },
  async input => {
    const {output} = await nutritionAssistantPrompt(input);
    return output!;
  }
);
