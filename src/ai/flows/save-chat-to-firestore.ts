
'use server';
/**
 * @fileOverview A flow to save a chat conversation to Firestore.
 *
 * - saveChatToFirestore - Saves chat history and user details to Firestore.
 * - SaveChatInput - The input type for the saveChatToFirestore function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeApp, getApps, cert } from 'firebase-admin/app';

// Initialize Firebase Admin SDK
if (getApps().length === 0) {
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (serviceAccountJson) {
    // Running in a local or CI environment with service account credentials
    initializeApp({
      credential: cert(JSON.parse(serviceAccountJson)),
      projectId: 'evenpath-ai',
    });
  } else {
    // Running in a Firebase environment (e.g., App Hosting, Cloud Functions)
    // The SDK will automatically discover credentials.
    initializeApp();
  }
}

const db = getFirestore();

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
      console.error('Error saving chat to Firestore:', error);
      // It's important not to throw from a flow unless it's a critical, unrecoverable error.
      // We return a failure state instead.
      return { success: false };
    }
  }
);
