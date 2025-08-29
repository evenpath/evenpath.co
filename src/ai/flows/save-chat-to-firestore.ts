
'use server';
/**
 * @fileOverview A flow to save a chat conversation to Firestore.
 *
 * - saveChatToFirestore - Saves chat history and user details to Firestore.
 * - SaveChatInput - The input type for the saveChatTofirestore function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { db } from '@/lib/firebase-admin';

const SaveChatInputSchema = z.object({
  name: z.string().describe('The name of the user.'),
  email: z.string().email().describe('The email of the user.'),
  chatHistory: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })
    )
    .describe('The full chat history between the user and the assistant.'),
});
export type SaveChatInput = z.infer<typeof SaveChatInputSchema>;

export async function saveChatToFirestore(
  input: SaveChatInput
): Promise<{ success: boolean; documentId?: string }> {
  return saveChatToFirestoreFlow(input);
}

const saveChatToFirestoreFlow = ai.defineFlow(
  {
    name: 'saveChatToFirestoreFlow',
    inputSchema: SaveChatInputSchema,
    outputSchema: z.object({
      success: z.boolean(),
      documentId: z.string().optional(),
    }),
  },
  async (input) => {
    try {
      console.log('Attempting to save chat to Firestore for:', input.email);
       if (!db) {
        console.error('Firestore db instance is not available in saveChatToFirestoreFlow.');
        throw new Error('Firestore database is not initialized.');
      }
      const leadsCollection = db.collection('leads');
      const docRef = await leadsCollection.add({
        name: input.name,
        email: input.email,
        chatHistory: input.chatHistory,
        createdAt: new Date(),
        status: 'new', // Default status for a new lead
      });

      console.log('Chat history saved to Firestore with ID: ', docRef.id);
      return { success: true, documentId: docRef.id };
    } catch (error) {
      console.error('CRITICAL: Error saving chat to Firestore:', error);
      // It's important not to throw from a flow unless it's a critical, unrecoverable error.
      // We return a failure state instead.
      return { success: false };
    }
  }
);
