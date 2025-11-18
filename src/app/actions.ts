'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  email: z.string().email({ message: "Por favor, introduce una dirección de correo electrónico válida." }),
  message: z.string().min(10, { message: "El mensaje debe tener al menos 10 caracteres." }),
});

export async function submitContactForm(data: { name: string; email: string; message: string; }) {
  const validatedFields = contactSchema.safeParse(data);

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.flatten().fieldErrors;
    const firstError = Object.values(errorMessages).flat()[0] || 'Datos proporcionados no válidos.';
    return {
      success: false,
      message: firstError,
    };
  }
  
  // Aquí normalmente enviarías un correo electrónico, guardarías en una base de datos, etc.
  // Para este ejemplo, solo simularemos una respuesta exitosa.
  console.log('Datos del formulario enviados:', validatedFields.data);
  
  return {
    success: true,
    message: '¡Gracias por tu mensaje! Te responderé pronto.',
  };
}
