import { api } from "./api";

const crearParametrosConsulta = (filtros = {}) =>
  Object.fromEntries(
    Object.entries(filtros).filter(
      ([, valor]) => valor !== "" && valor !== null && valor !== undefined,
    ),
  );

export const planesService = {
  planesActivos: () => api.get("/api/planes/activos").then((res) => res.data),

  consultarPlanes: (filtros) =>
    api
      .get("/api/planes", {
        params: crearParametrosConsulta(filtros),
      })
      .then((res) => res.data),

  crearPlan: (data) => api.post("/api/planes", data).then((res) => res.data),

  modificarPlan: (id, data) =>
    api.put(`/api/planes/${id}`, data).then((res) => res.data),

  desactivarPlan: (id) =>
    api.patch(`/api/planes/${id}/desactivar`).then((res) => res.data),

  reactivarPlan: (id) =>
    api.patch(`/api/planes/${id}/reactivar`).then((res) => res.data),
};
