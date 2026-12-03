import { api } from "./api";

const crearParametrosConsulta = (filtros = {}) =>
  Object.fromEntries(
    Object.entries(filtros).filter(
      ([, valor]) => valor !== "" && valor !== null && valor !== undefined,
    ),
  );

export const usuariosService = {
  crearAlumno: (data) =>
    api.post("/api/usuarios/alumnos", data).then((res) => res.data),

  crearProfesor: (data) =>
    api.post("/api/usuarios/profesores", data).then((res) => res.data),

  crearAdminGestion: (data) =>
    api.post("/api/usuarios/admin-gestion", data).then((res) => res.data),

  consultarAlumnos: (filtros) =>
    api
      .get("/api/usuarios/alumnos", {
        params: crearParametrosConsulta(filtros),
      })
      .then((res) => res.data),

  consultarAlumnosActivos: () =>
    api.get("/api/usuarios/alumnos/activos").then((res) => res.data),

  consultarProfesores: (filtros) =>
    api
      .get("/api/usuarios/profesores", {
        params: crearParametrosConsulta(filtros),
      })
      .then((res) => res.data),

  consultarProfesoresActivos: () =>
    api.get("/api/usuarios/profesores/activos").then((res) => res.data),

  consultarProfesoresConTurnos: () =>
    api.get("/api/usuarios/profesores/con-turnos").then((res) => res.data),

  consultarAdministradoresGestion: (filtros) =>
    api
      .get("/api/usuarios/admin-gestion", {
        params: crearParametrosConsulta(filtros),
      })
      .then((res) => res.data),

  modificarAlumno: (id, data) =>
    api.put(`/api/usuarios/alumnos/${id}`, data).then((res) => res.data),

  modificarProfesor: (id, data) =>
    api.put(`/api/usuarios/profesores/${id}`, data).then((res) => res.data),

  modificarAdminGestion: (id, data) =>
    api.put(`/api/usuarios/admin-gestion/${id}`, data).then((res) => res.data),

  desactivarAlumno: (id) =>
    api.patch(`/api/usuarios/alumnos/${id}/desactivar`).then((res) => res.data),

  reactivarAlumno: (id) =>
    api.patch(`/api/usuarios/alumnos/${id}/reactivar`).then((res) => res.data),

  desactivarProfesor: (id) =>
    api
      .patch(`/api/usuarios/profesores/${id}/desactivar`)
      .then((res) => res.data),

  reactivarProfesor: (id) =>
    api
      .patch(`/api/usuarios/profesores/${id}/reactivar`)
      .then((res) => res.data),

  desactivarAdminGestion: (id) =>
    api
      .patch(`/api/usuarios/admin-gestion/${id}/desactivar`)
      .then((res) => res.data),

  reactivarAdminGestion: (id) =>
    api
      .patch(`/api/usuarios/admin-gestion/${id}/reactivar`)
      .then((res) => res.data),
};
