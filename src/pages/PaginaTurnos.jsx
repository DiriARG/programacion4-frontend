import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button, Label, ListBox, Select, Spinner } from "@heroui/react";
import {
  IconArrowLeft,
  IconFilter,
  IconRefresh,
  IconSearch,
  IconPlus,
} from "@tabler/icons-react";
import { Link } from "react-router";

import { CampoFormulario } from "../components/comunes/CampoFormulario";
import { TablaTurnos } from "../components/turnos/TablaTurnos";
import { DetalleTurnoModal } from "../components/turnos/DetalleTurnoModal";
import { CrearTurnoModal } from "../components/turnos/CrearTurnoModal";
import { ModificarTurnoModal } from "../components/turnos/ModificarTurnoModal";
import { CambioEstadoTurnoModal } from "../components/turnos/CambioEstadoTurnoModal";
import { InscribirAlumnoModal } from "../components/turnos/InscribirAlumnoModal";
import { turnosService } from "../services/turnosService";
import { usuariosService } from "../services/usuariosService";
import { nombresDias } from "../utils/formatearDiaYHora";

const turnosPorPagina = 10;

const filtrosIniciales = {
  busqueda: "",
  estado: "TODOS",
  diaSemana: "TODOS",
  profesorId: "",
};

export function PaginaTurnos() {
  const [filtrosFormulario, setFiltrosFormulario] = useState(filtrosIniciales);
  const [filtrosAplicados, setFiltrosAplicados] = useState(filtrosIniciales);
  const [paginaActual, setPaginaActual] = useState(0);

  const [crearTurnoModalAbierto, setCrearTurnoModalAbierto] = useState(false);
  const [turnoSeleccionado, setTurnoSeleccionado] = useState(null);
  const [turnoAModificar, setTurnoAModificar] = useState(null);
  const [cambioEstadoTurno, setCambioEstadoTurno] = useState(null);
  const [turnoAInscribir, setTurnoAInscribir] = useState(null);

  const {
    data: turnosPaginados,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["turnos", filtrosAplicados, paginaActual, turnosPorPagina],
    queryFn: () => {
      const parametros = {
        busqueda: filtrosAplicados.busqueda,
        activo:
          filtrosAplicados.estado === "TODOS"
            ? ""
            : filtrosAplicados.estado === "ACTIVO",
        diaSemana:
          filtrosAplicados.diaSemana === "TODOS"
            ? ""
            : filtrosAplicados.diaSemana,
        profesorId: filtrosAplicados.profesorId,
        page: paginaActual,
        size: turnosPorPagina,
      };

      return turnosService.consultarTurnos(parametros);
    },
  });

  const {
    data: profesoresConTurnos = [],
    isPending: profesoresPendientes,
    isError: profesoresError,
    refetch: refetchProfesores,
  } = useQuery({
    queryKey: ["profesores", "con-turnos"],
    queryFn: usuariosService.consultarProfesoresConTurnos,
  });

  // Para la consulta específica.
  const {
    data: turnoDetalle,
    isPending: detallePendiente,
    isError: detalleError,
  } = useQuery({
    queryKey: ["turno", turnoSeleccionado?.id],
    queryFn: () => turnosService.consultarTurno(turnoSeleccionado.id),
    enabled: Boolean(turnoSeleccionado),
  });

  const abrirDetalleTurno = (turno) => {
    setTurnoSeleccionado(turno);
  };

  const abrirModificarTurno = (turno) => {
    setTurnoAModificar(turno);
  };

  const abrirCambioEstadoTurno = (turno, accion) => {
    setCambioEstadoTurno({ turno, accion });
  };

  const abrirInscribirAlumno = (turno) => {
    setTurnoAInscribir(turno);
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
              <p className="etiqueta text-azul-500">Gestión de turnos</p>

              <h1 className="heading-xl mt-3 text-hueso">Turnos</h1>

              <p className="mt-3 max-w-2xl text-sm text-hierro-400">
                Consultá los turnos del gimnasio, sus profesores asignados, días
                y horarios de cada clase.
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

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <CampoFormulario
                label="Buscar clase"
                placeholder="Nombre de la clase"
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
                  Estado del turno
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

              <Select
                className="w-full"
                variant="secondary"
                placeholder="Seleccioná un día"
                value={filtrosFormulario.diaSemana}
                onChange={(valor) =>
                  actualizarFiltro("diaSemana", valor ?? "TODOS")
                }
              >
                <Label className="font-titulos text-xs tracking-[0.2em] text-hierro-200 uppercase">
                  Día de la semana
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

                    {Object.entries(nombresDias).map(([valor, nombre]) => (
                      <ListBox.Item key={valor} id={valor} textValue={nombre}>
                        {nombre}
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>

              <Select
                className="w-full"
                variant="secondary"
                placeholder={
                  profesoresPendientes
                    ? "Cargando profesores..."
                    : profesoresError
                      ? "No se pudieron cargar"
                      : profesoresConTurnos.length === 0
                        ? "No hay profesores con turnos"
                        : "Todos los profesores"
                }
                value={filtrosFormulario.profesorId || "TODOS"}
                onChange={(valor) =>
                  actualizarFiltro(
                    "profesorId",
                    valor === "TODOS" ? "" : (valor ?? ""),
                  )
                }
                isDisabled={
                  profesoresPendientes ||
                  profesoresError ||
                  profesoresConTurnos.length === 0
                }
              >
                <Label className="font-titulos text-xs tracking-[0.2em] text-hierro-200 uppercase">
                  Profesor
                </Label>

                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="TODOS" textValue="Todos los profesores">
                      Todos los profesores
                    </ListBox.Item>

                    {profesoresConTurnos.map((profesor) => {
                      const nombreCompleto = `${profesor.nombre} ${profesor.apellido}`;

                      return (
                        <ListBox.Item
                          key={profesor.id}
                          id={String(profesor.id)}
                          textValue={nombreCompleto}
                        >
                          {nombreCompleto}
                        </ListBox.Item>
                      );
                    })}
                  </ListBox>
                </Select.Popover>
              </Select>
            </div>

            {profesoresPendientes ? (
              <p className="text-xs text-hierro-400">
                Cargando profesores con turnos...
              </p>
            ) : profesoresError ? (
              <div className="flex flex-col gap-2 text-xs text-hierro-400 sm:flex-row sm:items-center">
                <p>No se pudieron consultar los profesores disponibles.</p>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onPress={() => refetchProfesores()}
                >
                  Reintentar consulta
                </Button>
              </div>
            ) : profesoresConTurnos.length === 0 ? (
              <p className="text-xs text-hierro-400">
                No hay profesores con turnos asignados para seleccionar.
              </p>
            ) : null}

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
                  Listado de turnos
                </h2>

                <p className="mt-1 text-sm text-hierro-400">
                  Ordenados por día de la semana y hora de inicio.
                </p>
              </div>

              <Button
                type="button"
                variant="primary"
                size="md"
                onPress={() => setCrearTurnoModalAbierto(true)}
              >
                <IconPlus size={16} />
                Crear turno
              </Button>
            </div>

            {isPending ? (
              <div className="flex min-h-60 items-center justify-center">
                <Spinner size="lg" />
              </div>
            ) : isError ? (
              <div className="surface-plate p-6 text-center">
                <p className="text-sm text-hierro-200">
                  No se pudieron cargar los turnos.
                </p>

                <p className="mt-2 text-sm text-hierro-400">
                  Ocurrió un problema al consultar el listado.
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
              <TablaTurnos
                turnos={turnosPaginados?.content ?? []}
                paginaActual={paginaActual}
                totalPaginas={turnosPaginados?.totalPages ?? 0}
                totalElementos={turnosPaginados?.totalElements ?? 0}
                registrosPorPagina={turnosPorPagina}
                onCambiarPagina={setPaginaActual}
                onVerDetalle={abrirDetalleTurno}
                onModificar={abrirModificarTurno}
                onCambiarEstado={abrirCambioEstadoTurno}
                onInscribirAlumno={abrirInscribirAlumno}
              />
            )}
          </section>

          <CrearTurnoModal
            isOpen={crearTurnoModalAbierto}
            onOpenChange={setCrearTurnoModalAbierto}
          />

          <DetalleTurnoModal
            isOpen={turnoSeleccionado !== null}
            onOpenChange={(abierto) => {
              if (!abierto) {
                setTurnoSeleccionado(null);
              }
            }}
            turno={turnoDetalle}
            isPending={detallePendiente}
            isError={detalleError}
          />

          <ModificarTurnoModal
            isOpen={turnoAModificar !== null}
            onOpenChange={(abierto) => {
              if (!abierto) {
                setTurnoAModificar(null);
              }
            }}
            turno={turnoAModificar}
          />

          <InscribirAlumnoModal
            isOpen={turnoAInscribir !== null}
            onOpenChange={(abierto) => {
              if (!abierto) {
                setTurnoAInscribir(null);
              }
            }}
            turno={turnoAInscribir}
          />

          <CambioEstadoTurnoModal
            isOpen={cambioEstadoTurno !== null}
            onOpenChange={(abierto) => {
              if (!abierto) {
                setCambioEstadoTurno(null);
              }
            }}
            turno={cambioEstadoTurno?.turno}
            accion={cambioEstadoTurno?.accion}
            cambiarEstado={
              cambioEstadoTurno?.accion === "desactivar"
                ? turnosService.desactivarTurno
                : turnosService.reactivarTurno
            }
          />
        </div>
      </section>
    </main>
  );
}

export default PaginaTurnos;
