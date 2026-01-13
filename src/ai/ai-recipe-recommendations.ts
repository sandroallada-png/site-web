'use server';

/**
 * @fileOverview A personalized recipe recommendation AI agent.
 *
 * - getRecipeRecommendations - A function that handles the recipe recommendation process.
 * - RecipeRecommendationsInput - The input type for the getRecipeRecommendations function.
 * - RecipeRecommendationsOutput - The return type for the getRecipeRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecipeRecommendationsInputSchema = z.object({
  dietaryRestrictions: z
    .string()
    .describe('The dietary restrictions of the user (e.g., vegetarian, gluten-free).'),
  preferences: z.string().describe('The food preferences of the user (e.g., Italian, spicy).'),
  availableIngredients: z
    .string()
    .describe('The ingredients that the user has available.'),
});
export type RecipeRecommendationsInput = z.infer<
  typeof RecipeRecommendationsInputSchema
>;

const RecipeRecommendationsOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe('An array of recipe recommendations based on the user input.'),
});
export type RecipeRecommendationsOutput = z.infer<
  typeof RecipeRecommendationsOutputSchema
>;

export async function getRecipeRecommendations(
  input: RecipeRecommendationsInput
): Promise<RecipeRecommendationsOutput> {
  return recipeRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recipeRecommendationsPrompt',
  input: {schema: RecipeRecommendationsInputSchema},
  output: {schema: RecipeRecommendationsOutputSchema},
  prompt: `You are a recipe recommendation expert.

You will provide a list of recipe recommendations based on the user's dietary restrictions, preferences, and available ingredients.

Dietary Restrictions: {{{dietaryRestrictions}}}
Preferences: {{{preferences}}}
Available Ingredients: {{{availableIngredients}}}

Recipes:`, // Fixed Handlebars syntax here
});

const recipeRecommendationsFlow = ai.defineFlow(
  {
    name: 'recipeRecommendationsFlow',
    inputSchema: RecipeRecommendationsInputSchema,
    outputSchema: RecipeRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
