'use server';

import { contactSchema } from '@/lib/schemas';

export async function submitContactForm(data: { name: string; email: string; message: string }) {
  const validatedFields = contactSchema.safeParse(data);

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.flatten().fieldErrors;
    const allErrors = Object.values(errorMessages).flat();
    return {
      success: false,
      message: allErrors.length > 0 ? allErrors.join('. ') : 'Datos proporcionados no válidos.',
      errors: allErrors,
    };
  }

  console.log('Datos del formulario enviados:', validatedFields.data);

  return {
    success: true,
    message: '¡Gracias por tu mensaje! Te responderé pronto.',
  };
}
