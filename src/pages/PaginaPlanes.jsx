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
import { TablaPlanes } from "../components/planes/TablaPlanes";
import { CrearPlanModal } from "../components/planes/CrearPlanModal";
import { ModificarPlanModal } from "../components/planes/ModificarPlanModal";
import { CambioEstadoPlanModal } from "../components/planes/CambioEstadoPlanModal";
import { planesService } from "../services/planesService";

const planesPorPagina = 10;

const filtrosIniciales = {
  busqueda: "",
  estado: "TODOS",
};

export function PaginaPlanes() {
  const [filtrosFormulario, setFiltrosFormulario] = useState(filtrosIniciales);
  const [filtrosAplicados, setFiltrosAplicados] = useState(filtrosIniciales);
  const [paginaActual, setPaginaActual] = useState(0);

  const [crearPlanModalAbierto, setCrearPlanModalAbierto] = useState(false);
  const [planSeleccionado, setPlanSeleccionado] = useState(null);
  const [cambioEstadoPlan, setCambioEstadoPlan] = useState(null);

  const {
    data: planesPaginados,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["planes", filtrosAplicados, paginaActual, planesPorPagina],
    queryFn: () => {
      const parametros = {
        busqueda: filtrosAplicados.busqueda,
        activo:
          filtrosAplicados.estado === "TODOS"
            ? ""
            : filtrosAplicados.estado === "ACTIVO",
        page: paginaActual,
        size: planesPorPagina,
      };

      return planesService.consultarPlanes(parametros);
    },
  });

  const abrirModificarPlanModal = (plan) => {
    setPlanSeleccionado(plan);
  };

  const abrirCambioEstadoPlan = (plan, accion) => {
    setCambioEstadoPlan({ plan, accion });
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
              <p className="etiqueta text-azul-500">Gestión de planes</p>

              <h1 className="heading-xl mt-3 text-hueso">Planes</h1>

              <p className="mt-3 max-w-2xl text-sm text-hierro-400">
                Consultá los planes disponibles, sus precios, beneficios y
                estado de actividad.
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
                label="Buscar plan"
                placeholder="Nombre, descripción o beneficio"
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
                  Estado del plan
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
                  Listado de planes
                </h2>

                <p className="mt-1 text-sm text-hierro-400">
                  Ordenados alfabéticamente por nombre.
                </p>
              </div>

              <Button
                type="button"
                variant="primary"
                size="md"
                onPress={() => setCrearPlanModalAbierto(true)}
              >
                <IconPlus size={16} />
                Crear plan
              </Button>
            </div>

            {isPending ? (
              <div className="flex min-h-60 items-center justify-center">
                <Spinner size="lg" />
              </div>
            ) : isError ? (
              <div className="surface-plate p-6 text-center">
                <p className="text-sm text-hierro-200">
                  No se pudieron cargar los planes.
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
              <TablaPlanes
                planes={planesPaginados?.content ?? []}
                paginaActual={paginaActual}
                totalPaginas={planesPaginados?.totalPages ?? 0}
                totalElementos={planesPaginados?.totalElements ?? 0}
                registrosPorPagina={planesPorPagina}
                onCambiarPagina={setPaginaActual}
                onModificar={abrirModificarPlanModal}
                onCambiarEstado={abrirCambioEstadoPlan}
              />
            )}
          </section>

          <CrearPlanModal
            isOpen={crearPlanModalAbierto}
            onOpenChange={setCrearPlanModalAbierto}
          />

          <ModificarPlanModal
            isOpen={planSeleccionado !== null}
            onOpenChange={(abierto) => {
              if (!abierto) {
                setPlanSeleccionado(null);
              }
            }}
            plan={planSeleccionado}
          />

          <CambioEstadoPlanModal
            isOpen={cambioEstadoPlan !== null}
            onOpenChange={(abierto) => {
              if (!abierto) {
                setCambioEstadoPlan(null);
              }
            }}
            plan={cambioEstadoPlan?.plan}
            accion={cambioEstadoPlan?.accion}
            cambiarEstado={
              cambioEstadoPlan?.accion === "desactivar"
                ? planesService.desactivarPlan
                : planesService.reactivarPlan
            }
          />
        </div>
      </section>
    </main>
  );
}

export default PaginaPlanes;
