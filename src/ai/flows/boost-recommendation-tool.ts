'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing boost recommendations to shop owners.
 *
 * - getBoostRecommendation - A function that takes offer details and provides boost recommendations.
 * - BoostRecommendationInput - The input type for the getBoostRecommendation function.
 * - BoostRecommendationOutput - The return type for the getBoostRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BoostRecommendationInputSchema = z.object({
  title: z.string().describe('The title of the offer.'),
  description: z.string().describe('A detailed description of the offer.'),
  discount: z.number().describe('The discount percentage of the offer.'),
  imageUrl: z.string().optional().describe('URL of the offer image, if available.'),
  locationLat: z.number().describe('Latitude of the offer location.'),
  locationLng: z.number().describe('Longitude of the offer location.'),
  createdAt: z.string().describe('Date and time when the offer was created.  Should be an ISO date string.'),
  boosted: z.boolean().describe('Whether the offer is currently boosted.'),
});
export type BoostRecommendationInput = z.infer<typeof BoostRecommendationInputSchema>;

const BoostRecommendationOutputSchema = z.object({
  recommendation: z.string().describe('A detailed recommendation for boosting the offer, including suggested duration and budget.'),
  reasoning: z.string().describe('The reasoning behind the recommendation, based on the offer details.'),
});
export type BoostRecommendationOutput = z.infer<typeof BoostRecommendationOutputSchema>;

export async function getBoostRecommendation(input: BoostRecommendationInput): Promise<BoostRecommendationOutput> {
  return boostRecommendationFlow(input);
}

const boostRecommendationPrompt = ai.definePrompt({
  name: 'boostRecommendationPrompt',
  input: {schema: BoostRecommendationInputSchema},
  output: {schema: BoostRecommendationOutputSchema},
  prompt: `You are an AI-powered marketing consultant specializing in offer optimization for local businesses.

  Analyze the following offer details and provide a recommendation for boosting the offer to increase its visibility and attract more customers.
  Include a suggested duration (in days) and budget for the boost.
  Explain your reasoning behind the recommendation, considering the offer details such as title, description, discount, and location.

  Offer Title: {{{title}}}
  Offer Description: {{{description}}}
  Discount: {{{discount}}}%
  Image URL: {{#if imageUrl}}{{{imageUrl}}}{{else}}No image available{{/if}}
  Location (Latitude): {{{locationLat}}}
  Location (Longitude): {{{locationLng}}} 
  Created At: {{{createdAt}}}
  Currently Boosted: {{#if boosted}}Yes{{else}}No{{/if}}
  \n
  Provide your recommendation and reasoning in a clear and concise manner.
  `,
});

const boostRecommendationFlow = ai.defineFlow(
  {
    name: 'boostRecommendationFlow',
    inputSchema: BoostRecommendationInputSchema,
    outputSchema: BoostRecommendationOutputSchema,
  },
  async input => {
    const {output} = await boostRecommendationPrompt(input);
    return output!;
  }
);
