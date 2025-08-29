'use server';

import { z } from 'zod';

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  company: z.string().optional(),
  message: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export async function submitInquiry(values: FormValues) {
  try {
    // Here you would typically send an email, save to a database, etc.
    // For this example, we'll just log the data to the console.
    console.log('New inquiry received:', values);

    // Simulate a network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: true, message: 'Inquiry submitted successfully!' };
  } catch (error) {
    console.error('Error submitting inquiry:', error);
    return { success: false, message: 'Failed to submit inquiry.' };
  }
}
