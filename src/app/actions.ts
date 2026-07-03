'use server';

import { contactSchema } from '@/lib/schemas';
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function submitContactForm(data: { name: string; email: string; message: string }) {
  const validatedFields = contactSchema.safeParse(data);

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.flatten().fieldErrors;
    return {
      success: false,
      message: 'Corrige los errores del formulario.',
      errors: Object.values(errorMessages).flat(),
    };
  }

  const { name, email, message } = validatedFields.data;

  if (resend) {
    const { error } = await resend.emails.send({
      from: 'Contacto Web <onboarding@resend.dev>',
      to: process.env.CONTACT_EMAIL || 'edson@codestream.dev',
      subject: `Nuevo mensaje de ${name}`,
      html: `
        <h2>Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    });

    if (error) {
      console.error('Error al enviar email:', error);
      return {
        success: false,
        message: 'Error al enviar el mensaje. Intenta de nuevo más tarde.',
      };
    }
  } else {
    console.log('Formulario recibido (modo desarrollo):', { name, email, message });
  }

  return {
    success: true,
    message: '¡Gracias por tu mensaje! Te responderé pronto.',
  };
}
