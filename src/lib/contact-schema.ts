import { z } from "zod";

/** Esquema compartido entre el Route Handler y el formulario del cliente. */
export const contactSchema = z.object({
  nombre: z.string().trim().min(2, "El nombre debe tener al menos 2 caracteres."),
  email: z.email("Ingresa un correo válido."),
  empresa: z.string().trim().max(120).optional().or(z.literal("")),
  mensaje: z.string().trim().min(10, "Cuéntanos un poco más (mínimo 10 caracteres)."),
});

export type ContactInput = z.infer<typeof contactSchema>;
