'use server';
/**
 * @fileOverview An AI-powered chat support flow.
 *
 * - aiPoweredChatSupport - A function that handles the chat support process.
 * - AiPoweredChatSupportInput - The input type for the aiPoweredChatSupport function.
 * - AiPoweredChatSupportOutput - The return type for the aiPoweredChatSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoweredChatSupportInputSchema = z.object({
  message: z.string().describe('The message from the user.'),
  chatHistory: z.array(z.object({role: z.enum(['user', 'assistant']), content: z.string()})).optional().describe('The chat history between the user and the assistant.'),
});
export type AiPoweredChatSupportInput = z.infer<typeof AiPoweredChatSupportInputSchema>;

const AiPoweredChatSupportOutputSchema = z.object({
  response: z.string().describe('The response from the AI assistant.'),
});
export type AiPoweredChatSupportOutput = z.infer<typeof AiPoweredChatSupportOutputSchema>;

export async function aiPoweredChatSupport(input: AiPoweredChatSupportInput): Promise<AiPoweredChatSupportOutput> {
  return aiPoweredChatSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredChatSupportPrompt',
  input: {schema: AiPoweredChatSupportInputSchema},
  output: {schema: AiPoweredChatSupportOutputSchema},
  prompt: `You are an AI-powered chat support agent for EvenPath AI, a company that specializes in AI-first strategies that drive efficiency and growth. You should respond to user messages in a helpful and informative way. Be friendly and concise.

Chat History:
{{#if chatHistory}}
{{#each chatHistory}}
  {{this.role}}: {{this.content}}
{{/each}}
{{/if}}

User Message: {{message}}`,
});

const aiPoweredChatSupportFlow = ai.defineFlow(
  {
    name: 'aiPoweredChatSupportFlow',
    inputSchema: AiPoweredChatSupportInputSchema,
    outputSchema: AiPoweredChatSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
