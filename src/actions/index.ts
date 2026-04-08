import { z } from "astro/zod";
import { defineAction } from "astro:actions";
import { Resend } from "resend";

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const server = {
    sendContact: defineAction({
        accept: "form",
        input: z.object({
            name: z.string().min(2),
            email: z.email(),
            phone: z.string().optional(),
            service: z.string().min(1),
            message: z.string().min(5),
        }),
        handler: async ({ name, email, phone, service, message }) => {
            const toEmail = import.meta.env.CONTACT_TO_EMAIL || "contact@alabordarbre.fr";
            const fromEmail = import.meta.env.RESEND_FROM_EMAIL || "[Alabordarbre.fr] <noreply@resend.alabordarbre.fr>";
            const phoneValue = phone || "N/A";

            const { data, error } = await resend.batch.send([
                {
                    from: fromEmail,
                    to: [toEmail],
                    replyTo: email,
                    subject: `Nouvelle demande depuis Alabordarbre-Cordiste - ${name}`,
                    html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
              <h2 style="margin-bottom: 12px;">Nouvelle demande depuis Alabordarbre-Cordiste</h2>
              <table style="border-collapse: collapse; width: 100%;">
                <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Nom</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${name}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Email</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${email}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Telephone</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${phoneValue}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Prestation</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${service}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Message</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${message}</td></tr>
              </table>
            </div>
          `,
                },
                {
                    from: fromEmail,
                    to: [email],
                    subject: "Votre message a bien ete envoye - Alabordarbre",
                    html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
              <h2 style="margin-bottom: 12px;">Merci pour votre message</h2>
              <p>Bonjour ${name},</p>
              <p>Nous avons bien recu votre demande et nous vous recontacterons rapidement.</p>
              <p>Resume de votre message :</p>
              <table style="border-collapse: collapse; width: 100%;">
                <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Prestation</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${service}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Telephone</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${phoneValue}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Message</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${message}</td></tr>
              </table>
              <p style="margin-top: 16px;">Cordialement,<br/>L'equipe Alabordarbre</p>
            </div>
          `,
                },
            ]);

            if (error) {
                throw new Error(error.message || "Echec de l'envoi du message");
            }

            return { ids: data?.data?.map((item) => item?.id).filter(Boolean) ?? [] };
        },
    }),
};
