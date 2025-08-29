
'use server';
/**
 * @fileOverview A flow to save a booking to Firestore.
 *
 * - saveBookingToFirestore - Saves booking details to Firestore.
 * - SaveBookingInput - The input type for the saveBookingToFirestore function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { db } from '@/lib/firebase-admin';

const SaveBookingInputSchema = z.object({
  name: z.string().describe('The name of the user.'),
  email: z.string().email().describe('The email of the user.'),
  bookingDateTime: z.string().datetime().describe('The ISO 8601 string of the booking date and time.'),
});
export type SaveBookingInput = z.infer<typeof SaveBookingInputSchema>;

export async function saveBookingToFirestore(
  input: SaveBookingInput
): Promise<{ success: boolean; documentId?: string }> {
  return saveBookingToFirestoreFlow(input);
}

const saveBookingToFirestoreFlow = ai.defineFlow(
  {
    name: 'saveBookingToFirestoreFlow',
    inputSchema: SaveBookingInputSchema,
    outputSchema: z.object({
      success: z.boolean(),
      documentId: z.string().optional(),
    }),
  },
  async (input) => {
    try {
      const bookingsCollection = db.collection('bookings');
      const docRef = await bookingsCollection.add({
        name: input.name,
        email: input.email,
        bookingDateTime: new Date(input.bookingDateTime),
        createdAt: new Date(),
        status: 'confirmed',
      });

      console.log('Booking saved to Firestore with ID: ', docRef.id);
      
      // Here you could add logic to send a confirmation email in a real-world scenario.
      
      return { success: true, documentId: docRef.id };
    } catch (error) {
      console.error('Error saving booking to Firestore:', error);
      return { success: false };
    }
  }
);
