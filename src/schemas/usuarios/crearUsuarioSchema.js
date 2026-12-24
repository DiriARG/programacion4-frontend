import { z } from "zod";

import { usuarioBaseSchema } from "./usuarioBaseSchema";

export const crearUsuarioSchema = usuarioBaseSchema.extend({
  contrasenia: z
    .string()
    .min(8, "La contraseña debe tener entre 8 y 64 caracteres.")
    .max(64, "La contraseña debe tener entre 8 y 64 caracteres."),
});
