import { usuariosService } from "../services/usuariosService";

export const crearUsuarioPorRol = {
  ALUMNO: usuariosService.crearAlumno,
  PROFESOR: usuariosService.crearProfesor,
  ADMIN_GESTION: usuariosService.crearAdminGestion,
};

export const configuracionUsuarios = {
  alumnos: {
    titulo: "Alumnos",
    descripcion:
      "Consultá los alumnos registrados, sus datos de contacto y su estado de actividad.",
    consultar: usuariosService.consultarAlumnos,
    modificar: usuariosService.modificarAlumno,
    desactivar: usuariosService.desactivarAlumno,
    reactivar: usuariosService.reactivarAlumno,
    rolCrear: "ALUMNO",
  },

  profesores: {
    titulo: "Profesores",
    descripcion:
      "Consultá los profesores registrados, sus datos de contacto y su estado de actividad.",
    consultar: usuariosService.consultarProfesores,
    modificar: usuariosService.modificarProfesor,
    desactivar: usuariosService.desactivarProfesor,
    reactivar: usuariosService.reactivarProfesor,
    rolCrear: "PROFESOR",
  },

  "admin-gestion": {
    titulo: "Administradores de gestión",
    descripcion:
      "Consultá los administradores de gestión registrados, sus datos de contacto y su estado de actividad.",
    consultar: usuariosService.consultarAdministradoresGestion,
    modificar: usuariosService.modificarAdminGestion,
    desactivar: usuariosService.desactivarAdminGestion,
    reactivar: usuariosService.reactivarAdminGestion,
    rolCrear: "ADMIN_GESTION",
  },
};
