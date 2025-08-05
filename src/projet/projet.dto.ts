import { z } from 'zod';

export const createProjetSchema = z.object({
  nom: z.string().min(1, 'Le nom est requis'),
  description: z.string().optional(),
});

export const updateProjetSchema = z.object({
  nom: z.string().min(1, 'Le nom est requis').optional(),
  description: z.string().optional(),
});

export type CreateProjetDto = z.infer<typeof createProjetSchema>;
export type UpdateProjetDto = z.infer<typeof updateProjetSchema>;