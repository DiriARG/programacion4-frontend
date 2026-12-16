import { api } from "./api";
import { crearParametrosConsulta } from "../utils/crearParametrosConsulta";

export const asistenciasService = {
  consultarHistorialAdministrativo: (filtros) =>
    api
      .get("/api/asistencias", {
        params: crearParametrosConsulta(filtros),
      })
      .then((res) => res.data),

  consultarHistorialProfesor: (filtros) =>
    api
      .get("/api/profesores/asistencias", {
        params: crearParametrosConsulta(filtros),
      })
      .then((res) => res.data),

  registrarAsistencia: (data) =>
    api.post("/api/asistencias", data).then((res) => res.data),
};
