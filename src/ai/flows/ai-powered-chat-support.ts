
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
import { saveChatToFirestore } from './save-chat-to-firestore';

const AiPoweredChatSupportInputSchema = z.object({
  message: z.string().describe('The message from the user.'),
  chatHistory: z.array(z.object({role: z.enum(['user', 'assistant']), content: z.string()})).optional().describe('The chat history between the user and the assistant.'),
  userInfo: z.object({name: z.string().optional(), email: z.string().optional()}).optional().describe('User information if collected.'),
});
export type AiPoweredChatSupportInput = z.infer<typeof AiPoweredChatSupportInputSchema>;

const AiPoweredChatSupportOutputSchema = z.object({
  response: z.string().describe('The response from the AI assistant.'),
  suggestedFollowUps: z.array(z.string()).describe('A list of 2-3 relevant follow-up questions the user might want to ask. Should be an empty array if no follow-ups are relevant.'),
  requestForInfo: z.boolean().describe('Set to true if the AI is now requesting user information after identifying them as a lead.'),
});
export type AiPoweredChatSupportOutput = z.infer<typeof AiPoweredChatSupportOutputSchema>;

export async function aiPoweredChatSupport(input: AiPoweredChatSupportInput): Promise<AiPoweredChatSupportOutput> {
  const result = await aiPoweredChatSupportFlow(input);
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
- Answer questions about the company, its services (AI Automation and UI/UX), its mission, and its ethical approach.
- After providing a response, ALWAYS suggest 2-3 relevant follow-up questions in the 'suggestedFollowUps' field to keep the conversation going. The suggestions should be concise and directly related to the last answer. If there are no logical follow-ups, return an empty array.
- Keep responses concise, informative, and friendly. Maintain a slightly professional but approachable tone.
- If the user explicitly asks to "schedule a call", "get a quote", "talk to sales", "contact someone" or similar direct buying signals, transition the conversation to collect their information. Ask for their name and email so a team member can follow up. Set 'requestForInfo' to true ONLY when you are asking for this information.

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
    // If user has provided their info and this is the "thank you" message, save to firestore
    if (input.userInfo?.name && input.userInfo?.email) {
       await saveChatToFirestore({
            name: input.userInfo.name,
            email: input.userInfo.email,
            chatHistory: input.chatHistory!,
        });
        // Return a simple thank you message and end the flow here.
        return {
          response: "Thank you! We've received your information and a team member will be in touch with you shortly.",
          suggestedFollowUps: [],
          requestForInfo: false,
        }
    }
    
    // First, check if we are in the middle of an explicit info request.
    const lastAssistantMessage = input.chatHistory?.slice(-1).find(m => m.role === 'assistant');
    if (lastAssistantMessage?.content.includes('Could I get your name and email')) {
        // The AI has asked for info, so now we let the main prompt handle the user's reply.
        // It will either get the info or the user will decline. The prompt is designed to handle this.
        const {output} = await prompt(input);
        return output!;
    }

    const leadResult = await qualifyLead({ chatHistory: [...(input.chatHistory || []), { role: 'user', content: input.message }] });

    // IMPORTANT: Check for explicit "get in touch" trigger phrases from the user.
    const userWantsToConnect = /schedule|contact|talk to|quote|pricing|get in touch|speak to/i.test(input.message);

    if (leadResult.isPotentialLead && userWantsToConnect) {
        // The user is a lead AND they have asked to connect. NOW we ask for info.
        return {
            response: `It sounds like our services could be a great fit for you. I can have a specialist reach out. ${leadResult.summary}. Could I get your name and email to proceed?`,
            suggestedFollowUps: [],
            requestForInfo: true, // Signal to the UI that we are now collecting info
        };
    }

    const {output} = await prompt(input);
    
    // If the regular prompt decided to ask for info, respect that.
    if(output?.requestForInfo) {
      return output;
    }

    // If the user is a potential lead but hasn't asked to connect, gently guide them.
    if (leadResult.isPotentialLead) {
      const refinedOutput = {
        ...output!,
        response: `${output!.response} Based on your questions, it seems our services could align well with your goals.`,
        suggestedFollowUps: [
          "How would you schedule a call?",
          "What are your pricing models?",
          ...output!.suggestedFollowUps.slice(0,1), // Keep it concise
        ]
      }
      return refinedOutput;
    }
    
    return output!;
  }
);
