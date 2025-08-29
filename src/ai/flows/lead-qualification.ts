'use server';
/**
 * @fileOverview An AI flow to analyze a chat conversation and determine if the user is a potential lead.
 *
 * - qualifyLead - A function that analyzes chat history for lead potential.
 * - QualifyLeadInput - The input type for the qualifyLead function.
 * - QualifyLeadOutput - The return type for the qualifyLead function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QualifyLeadInputSchema = z.object({
  chatHistory: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })
    )
    .describe('The full chat history between the user and the assistant.'),
});
export type QualifyLeadInput = z.infer<typeof QualifyLeadInputSchema>;

const QualifyLeadOutputSchema = z.object({
  isPotentialLead: z
    .boolean()
    .describe(
      'Set to true if the user shows interest in services, pricing, or scheduling a consultation.'
    ),
  summary: z
    .string()
    .describe(
      'A brief summary of the user\'s needs and why they are considered a potential lead. Empty if not a lead.'
    ),
});
export type QualifyLeadOutput = z.infer<typeof QualifyLeadOutputSchema>;

export async function qualifyLead(
  input: QualifyLeadInput
): Promise<QualifyLeadOutput> {
  return qualifyLeadFlow(input);
}

const prompt = ai.definePrompt({
  name: 'qualifyLeadPrompt',
  input: { schema: QualifyLeadInputSchema },
  output: { schema: QualifyLeadOutputSchema },
  prompt: `You are an expert sales analyst. Your task is to analyze a chat conversation to determine if the user is a potential business lead for EvenPath, an AI and UI/UX consulting firm.

A user is considered a potential lead if they:
- Ask specific questions about services (e.g., "Can you build a custom chatbot?", "What does UI/UX consulting involve?").
- Inquire about pricing, costs, or request a quote.
- Express interest in scheduling a meeting, demo, or consultation.
- Describe a business problem that EvenPath's services could solve.
- Mention their company or role in a business context.

If the user is a potential lead, set 'isPotentialLead' to true and provide a concise summary of their needs. Otherwise, set 'isPotentialLead' to false.

Analyze the following chat history:
{{#each chatHistory}}
  {{this.role}}: {{this.content}}
{{/each}}
`,
});

const qualifyLeadFlow = ai.defineFlow(
  {
    name: 'qualifyLeadFlow',
    inputSchema: QualifyLeadInputSchema,
    outputSchema: QualifyLeadOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
