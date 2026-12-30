import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button, Label, ListBox, Select, Spinner, Tabs } from "@heroui/react";
import {
  IconArrowLeft,
  IconFilter,
  IconRefresh,
  IconSearch,
  IconUserPlus,
} from "@tabler/icons-react";
import { Link, useNavigate } from "react-router";

import { CampoFormulario } from "../components/comunes/CampoFormulario";
import { TablaUsuarios } from "../components/usuarios/TablaUsuarios";
import { CrearUsuarioModal } from "../components/usuarios/CrearUsuarioModal";
import { ModificarUsuarioModal } from "../components/usuarios/ModificarUsuarioModal";
import { CambioEstadoUsuarioModal } from "../components/usuarios/CambioEstadoUsuarioModal";
import { configuracionUsuarios } from "../utils/configuracionUsuarios";
import { PaginaNoEncontrada } from "./NoEncontrado";
import { useAutenticacion } from "../context/AutenticacionContext";

const usuariosPorPagina = 10;

const filtrosIniciales = {
  busqueda: "",
  estado: "TODOS",
};

const rutasPorTipoUsuario = {
  alumnos: "/usuarios/alumnos",
  profesores: "/usuarios/profesores",
  "admin-gestion": "/usuarios/admin-gestion",
};

/* Con key se reinician los estados locales al cambiar el tipo de usuario, o sea, al entrar a "Usuarios" (como ADMIN_GENERAL):
<ContenidoPaginaUsuarios key="alumnos" tipo="alumnos" />
Al navegar a profesores:
<ContenidoPaginaUsuarios key="profesores" tipo="profesores" />
Al cambiar la key, React reinicia el componente, limpiando los filtros.*/
export function PaginaUsuarios({ tipo }) {
  return <ContenidoPaginaUsuarios key={tipo} tipo={tipo} />;
}

function ContenidoPaginaUsuarios({ tipo }) {
  const [crearUsuarioModalAbierto, setCrearUsuarioModalAbierto] =
    useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [cambioEstadoUsuario, setCambioEstadoUsuario] = useState(null);

  const [filtrosFormulario, setFiltrosFormulario] = useState(filtrosIniciales);
  const [filtrosAplicados, setFiltrosAplicados] = useState(filtrosIniciales);
  const [paginaActual, setPaginaActual] = useState(0);

  const { rol } = useAutenticacion();
  const navigate = useNavigate();

  const configuracion = configuracionUsuarios[tipo];

  const {
    data: usuariosPaginados,
    isPending,
    isError,
    refetch,
  } = useQuery({
    // Permite que cada listado tenga su propia cache.
    queryKey: [
      "usuarios",
      tipo,
      filtrosAplicados,
      paginaActual,
      usuariosPorPagina,
    ],
    queryFn: () => {
      const parametros = {
        busqueda: filtrosAplicados.busqueda,
        activo:
          filtrosAplicados.estado === "TODOS"
            ? ""
            : filtrosAplicados.estado === "ACTIVO",
        page: paginaActual,
        size: usuariosPorPagina,
      };

      return configuracion.consultar(parametros);
    },
    // Solo ejecuta la consulta si existe una configuración válida para el tipo de usuario.
    enabled: Boolean(configuracion),
  });

  if (!configuracion) {
    return <PaginaNoEncontrada />;
  }

  const abrirModificarUsuarioModal = (usuario) => {
    // Guarda a quién se quiere modificar.
    setUsuarioSeleccionado(usuario);
  };

  const abrirCambioEstadoUsuario = (usuario, accion) => {
    setCambioEstadoUsuario({
      usuario,
      accion,
    });
  };

  const actualizarFiltro = (campo, valor) => {
    setFiltrosFormulario((actuales) => ({
      ...actuales,
      [campo]: valor,
    }));
  };

  const aplicarFiltros = (evento) => {
    evento.preventDefault();

    setFiltrosAplicados({
      ...filtrosFormulario,
      busqueda: filtrosFormulario.busqueda.trim(),
    });

    setPaginaActual(0);
  };

  const limpiarFiltros = () => {
    setFiltrosFormulario({ ...filtrosIniciales });
    setFiltrosAplicados({ ...filtrosIniciales });
    setPaginaActual(0);
  };

  // Recibe el tipo de usuario seleccionado en Tabs (onSelectionChange) y navega a su ruta correspondiente.
  const navegarATipoUsuario = (tipoUsuario) => {
    const ruta = rutasPorTipoUsuario[tipoUsuario];

    if (ruta) {
      navigate(ruta);
    }
  };

  return (
    <main className="min-h-screen bg-hierro-950 pt-10 pb-16">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="relative">
            <Link
              to="/"
              aria-label="Volver al inicio"
              className="mb-6 inline-flex items-center gap-2 font-titulos text-xs tracking-[0.2em] text-hierro-400 uppercase transition-colors hover:text-hueso min-[1600px]:absolute min-[1600px]:-left-[250px] min-[1600px]:top-6 min-[1600px]:mb-0"
            >
              <IconArrowLeft size={16} />
              Inicio
            </Link>

            <div>
              <p className="etiqueta text-azul-500">Gestión de usuarios</p>

              {rol === "ADMIN_GENERAL" && (
                <Tabs
                  className="mt-5 w-full"
                  variant="secondary"
                  selectedKey={tipo}
                  onSelectionChange={navegarATipoUsuario}
                >
                  <Tabs.ListContainer>
                    <Tabs.List
                      aria-label="Secciones de usuarios"
                      className="justify-start"
                    >
                      <Tabs.Tab
                        id="alumnos"
                        className="font-titulos text-xs tracking-[0.12em] uppercase"
                      >
                        Alumnos
                        <Tabs.Indicator />
                      </Tabs.Tab>

                      <Tabs.Tab
                        id="profesores"
                        className="font-titulos text-xs tracking-[0.12em] uppercase"
                      >
                        Profesores
                        <Tabs.Indicator />
                      </Tabs.Tab>

                      <Tabs.Tab
                        id="admin-gestion"
                        className="font-titulos text-xs tracking-[0.12em] uppercase"
                      >
                        Administradores de gestión
                        <Tabs.Indicator />
                      </Tabs.Tab>
                    </Tabs.List>
                  </Tabs.ListContainer>
                </Tabs>
              )}

              <h1 className="heading-xl mt-6 text-hueso">
                {configuracion.titulo}
              </h1>

              <p className="mt-3 max-w-2xl text-sm text-hierro-400">
                {configuracion.descripcion}
              </p>
            </div>
          </div>

          <form
            noValidate
            onSubmit={aplicarFiltros}
            className="surface-plate mt-8 space-y-5 p-5 sm:p-6"
          >
            <div className="flex items-center gap-2 border-b border-hierro-700 pb-4">
              <IconFilter size={20} className="text-azul-500" />

              <h2 className="font-titulos text-base tracking-[0.08em] text-hueso uppercase">
                Filtros de búsqueda
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <CampoFormulario
                label="Buscar usuario"
                placeholder="Nombre, apellido, DNI, email o teléfono"
                value={filtrosFormulario.busqueda}
                onChange={(evento) =>
                  actualizarFiltro("busqueda", evento.target.value)
                }
                autoComplete="off"
              />

              <Select
                className="w-full"
                variant="secondary"
                placeholder="Seleccioná un estado"
                value={filtrosFormulario.estado}
                onChange={(valor) =>
                  actualizarFiltro("estado", valor ?? "TODOS")
                }
              >
                <Label className="font-titulos text-xs tracking-[0.2em] text-hierro-200 uppercase">
                  Estado del usuario
                </Label>

                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="TODOS" textValue="Todos">
                      Todos
                    </ListBox.Item>

                    <ListBox.Item id="ACTIVO" textValue="Activos">
                      Activos
                    </ListBox.Item>

                    <ListBox.Item id="INACTIVO" textValue="Inactivos">
                      Inactivos
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
              </Select>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onPress={limpiarFiltros}
              >
                <IconRefresh size={16} />
                Limpiar filtros
              </Button>

              <Button type="submit" variant="primary" size="md">
                <IconSearch size={16} />
                Buscar
              </Button>
            </div>
          </form>

          <section className="mt-8 space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-titulos text-lg tracking-[0.08em] text-hueso uppercase">
                  Listado de usuarios
                </h2>

                <p className="mt-1 text-sm text-hierro-400">
                  Ordenados alfabéticamente por apellido y nombre.
                </p>
              </div>

              <Button
                type="button"
                variant="primary"
                size="md"
                onPress={() => setCrearUsuarioModalAbierto(true)}
              >
                <IconUserPlus size={16} />
                Crear usuario
              </Button>
            </div>

            {isPending ? (
              <div className="flex min-h-60 items-center justify-center">
                <Spinner size="lg" />
              </div>
            ) : isError ? (
              <div className="surface-plate p-6 text-center">
                <p className="text-sm text-hierro-200">
                  No se pudo cargar el listado.
                </p>

                <p className="mt-2 text-sm text-hierro-400">
                  Ocurrió un problema al consultar los usuarios.
                </p>

                <Button
                  className="mt-4"
                  variant="secondary"
                  size="md"
                  onPress={() => refetch()}
                >
                  Reintentar
                </Button>
              </div>
            ) : (
              <TablaUsuarios
                usuarios={usuariosPaginados?.content ?? []}
                paginaActual={paginaActual}
                totalPaginas={usuariosPaginados?.totalPages ?? 0}
                totalElementos={usuariosPaginados?.totalElements ?? 0}
                registrosPorPagina={usuariosPorPagina}
                onCambiarPagina={setPaginaActual}
                onModificar={abrirModificarUsuarioModal}
                onCambiarEstado={abrirCambioEstadoUsuario}
              />
            )}
          </section>
          <CrearUsuarioModal
            isOpen={crearUsuarioModalAbierto}
            onOpenChange={setCrearUsuarioModalAbierto}
            rolFijo={configuracion.rolCrear}
          />

          <ModificarUsuarioModal
            isOpen={usuarioSeleccionado !== null}
            onOpenChange={(abierto) => {
              if (!abierto) {
                setUsuarioSeleccionado(null);
              }
            }}
            usuario={usuarioSeleccionado}
            modificar={configuracion.modificar}
          />

          <CambioEstadoUsuarioModal
            isOpen={cambioEstadoUsuario !== null}
            onOpenChange={(abierto) => {
              if (!abierto) {
                setCambioEstadoUsuario(null);
              }
            }}
            usuario={cambioEstadoUsuario?.usuario}
            accion={cambioEstadoUsuario?.accion}
            cambiarEstado={
              cambioEstadoUsuario?.accion === "desactivar"
                ? configuracion.desactivar
                : configuracion.reactivar
            }
          />
        </div>
      </section>
    </main>
  );
}

export default PaginaUsuarios;
