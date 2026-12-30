export const menuPorRol = {
  ALUMNO: [
    { clave: "perfil", etiqueta: "Mi perfil" },
    {
      clave: "rutina",
      etiqueta: "Mi rutina",
      ruta: "/mi-rutina",
    },
  ],

  PROFESOR: [
    { clave: "perfil", etiqueta: "Mi perfil" },
    {
      clave: "asistencias",
      etiqueta: "Asistencias",
      ruta: "/asistencias",
    },
    {
      clave: "rutinas",
      etiqueta: "Rutinas",
      ruta: "/rutinas",
    },
  ],

  ADMIN_GESTION: [
    { clave: "perfil", etiqueta: "Mi perfil" },
    {
      clave: "alumnos",
      etiqueta: "Alumnos",
      ruta: "/usuarios/alumnos",
    },
    {
      clave: "turnos",
      etiqueta: "Turnos",
      ruta: "/turnos",
    },
    {
      clave: "asistencias",
      etiqueta: "Asistencias",
      ruta: "/asistencias",
    },
    {
      clave: "fichas-medicas",
      etiqueta: "Fichas médicas",
      ruta: "/fichas-medicas",
    },
  ],

  ADMIN_GENERAL: [
    { clave: "perfil", etiqueta: "Mi perfil" },
    {
      clave: "usuarios",
      etiqueta: "Usuarios",
      ruta: "/usuarios/alumnos",
    },
    {
      clave: "planes",
      etiqueta: "Planes",
      ruta: "/planes",
    },
    {
      clave: "turnos",
      etiqueta: "Turnos",
      ruta: "/turnos",
    },
    {
      clave: "asistencias",
      etiqueta: "Asistencias",
      ruta: "/asistencias",
    },
    {
      clave: "fichas-medicas",
      etiqueta: "Fichas médicas",
      ruta: "/fichas-medicas",
    },
    {
      clave: "ejercicios",
      etiqueta: "Catálogo de ejercicios",
      ruta: "/ejercicios",
    },
  ],
};
