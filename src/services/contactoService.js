import { api } from "./api";

export const contactoService = {
  enviarContacto: (data) =>
    api.post("/api/contacto", data).then((res) => res.data),
};

export default contactoService;
