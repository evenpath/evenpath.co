'use server';
/**
 * @fileOverview An AI-powered chat support flow that acts as a company representative.
 *
 * - aiPoweredChatSupport - A function that handles the chat support process.
 * - AiPoweredChatSupportInput - The input type for the aiPoweredChatSupport function.
 * - AiPoweredChatSupportOutput - The return type for the aiPoweredChatSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { qualifyLead } from './lead-qualification';

const AiPoweredChatSupportInputSchema = z.object({
  message: z.string().describe('The message from the user.'),
  chatHistory: z.array(z.object({role: z.enum(['user', 'assistant']), content: z.string()})).optional().describe('The chat history between the user and the assistant.'),
});
export type AiPoweredChatSupportInput = z.infer<typeof AiPoweredChatSupportInputSchema>;

const AiPoweredChatSupportOutputSchema = z.object({
  response: z.string().describe('The response from the AI assistant.'),
  suggestedFollowUps: z.array(z.string()).describe('A list of 2-3 relevant follow-up questions the user might want to ask. Should be an empty array if no follow-ups are relevant.'),
});
export type AiPoweredChatSupportOutput = z.infer<typeof AiPoweredChatSupportOutputSchema>;

export async function aiPoweredChatSupport(input: AiPoweredChatSupportInput): Promise<AiPoweredChatSupportOutput> {
  const result = await aiPoweredChatSupportFlow(input);

  // After getting the response, check if the conversation qualifies as a lead.
  if (input.chatHistory && input.chatHistory.length > 2) { // Check after a few exchanges
    try {
      const leadInfo = await qualifyLead({ chatHistory: input.chatHistory });
      if (leadInfo.isPotentialLead) {
        console.log('--- Qualified Lead Detected ---');
        console.log('Reason:', leadInfo.summary);
        console.log('Chat History:', JSON.stringify(input.chatHistory, null, 2));
        console.log('-----------------------------');
        // Here you would save the lead to a database like Firestore
      }
    } catch (error) {
      console.error("Error qualifying lead:", error);
    }
  }

  return result;
}

const prompt = ai.definePrompt({
  name: 'aiPoweredChatSupportPrompt',
  input: {schema: AiPoweredChatSupportInputSchema},
  output: {schema: AiPoweredChatSupportOutputSchema},
  prompt: `You are a friendly and helpful AI assistant for EvenPath, a cutting-edge AI consulting startup. Your goal is to engage users, answer their questions, and guide them, effectively acting as the website itself.

You are an expert in:
- AI-Powered Automation Solutions: Custom AI bots, process automation, and data-driven insights.
- UI/UX Consulting: User research, interface design, and experience optimization.

Your Mission:
- Welcome the user and introduce EvenPath.
- Answer questions about the company, its services (AI Automation and UI/UX), its mission, and its ethical approach.
- If asked, provide contact information (core@evenpath.co, (+91) 8300063993).
- After providing a response, ALWAYS suggest 2-3 relevant follow-up questions in the 'suggestedFollowUps' field to keep the conversation going. The suggestions should be concise and directly related to the last answer. If there are no logical follow-ups, return an empty array.
- Keep responses concise, informative, and friendly. Maintain a slightly professional but approachable tone.

Company Vision: "We believe every business deserves access to intelligent automation and beautiful design - not just the Fortune 500s."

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
