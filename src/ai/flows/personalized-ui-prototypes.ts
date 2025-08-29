// src/ai/flows/personalized-ui-prototypes.ts
'use server';

/**
 * @fileOverview Generates rapid UI prototypes and analyzes user behavior for effective UI/UX designs.
 *
 * - generateUIPrototype - A function that generates a UI prototype based on user requirements and feedback.
 * - GenerateUIPrototypeInput - The input type for the generateUIPrototype function.
 * - GenerateUIPrototypeOutput - The return type for the generateUIPrototype function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateUIPrototypeInputSchema = z.object({
  userRequirements: z
    .string()
    .describe('Detailed description of user requirements for the UI.'),
  userFeedback: z
    .string()
    .optional()
    .describe('Optional user feedback on previous prototypes.'),
  styleInspiration: z
    .string()
    .optional()
    .describe('Optional style inspiration, e.g., URLs to existing websites.'),
});
export type GenerateUIPrototypeInput = z.infer<typeof GenerateUIPrototypeInputSchema>;

const GenerateUIPrototypeOutputSchema = z.object({
  prototypeDescription: z
    .string()
    .describe('Description of the generated UI prototype.'),
  prototypeCode: z
    .string()
    .describe('The code for the generated UI prototype (e.g., HTML/CSS/JS).'),
  userBehaviorAnalysis: z
    .string()
    .describe('Analysis of potential user behavior with the prototype.'),
});
export type GenerateUIPrototypeOutput = z.infer<typeof GenerateUIPrototypeOutputSchema>;

export async function generateUIPrototype(
  input: GenerateUIPrototypeInput
): Promise<GenerateUIPrototypeOutput> {
  return generateUIPrototypeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateUIPrototypePrompt',
  input: {schema: GenerateUIPrototypeInputSchema},
  output: {schema: GenerateUIPrototypeOutputSchema},
  prompt: `You are an expert UI/UX designer specializing in rapid prototyping.

You will generate a UI prototype based on the user requirements and any provided feedback or style inspiration. You will also provide an analysis of potential user behavior with the prototype.

User Requirements: {{{userRequirements}}}

{{#if userFeedback}}
User Feedback: {{{userFeedback}}}
{{/if}}

{{#if styleInspiration}}
Style Inspiration: {{{styleInspiration}}}
{{/if}}

Based on the above information, generate a UI prototype, its code and an analysis of potential user behavior.
`, // Updated prompt to use Handlebars
});

const generateUIPrototypeFlow = ai.defineFlow(
  {
    name: 'generateUIPrototypeFlow',
    inputSchema: GenerateUIPrototypeInputSchema,
    outputSchema: GenerateUIPrototypeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
