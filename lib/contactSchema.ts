import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Imię musi mieć co najmniej 2 znaki").max(100),
  email: z.string().email("Podaj poprawny adres e-mail"),
  phone: z.string().max(20).optional().or(z.literal("")),
  message: z.string().min(10, "Wiadomość musi mieć co najmniej 10 znaków").max(2000),
});

export type ContactFormData = z.infer<typeof contactSchema>;
