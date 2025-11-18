'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export async function submitContactForm(data: { name: string; email: string; message: string; }) {
  const validatedFields = contactSchema.safeParse(data);

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.flatten().fieldErrors;
    const firstError = Object.values(errorMessages).flat()[0] || 'Invalid data provided.';
    return {
      success: false,
      message: firstError,
    };
  }
  
  // Here you would typically send an email, save to a database, etc.
  // For this example, we'll just simulate a success response.
  console.log('Form data submitted:', validatedFields.data);
  
  return {
    success: true,
    message: 'Thank you for your message! I will get back to you soon.',
  };
}
