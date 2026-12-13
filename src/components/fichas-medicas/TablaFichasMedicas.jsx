import {
  Button,
  Chip,
  Dropdown,
  Label,
  Pagination,
  Table,
} from "@heroui/react";
import { IconDotsVertical, IconEye, IconRefresh } from "@tabler/icons-react";
import { formatearFecha } from "../../utils/formatearDiaYHora";
import { TextoExpandible } from "../comunes/TextoExpandible";
import { esFechaCalendarioValida } from "../../utils/validacionesFecha";

// Anticipación con la que se advierte que una ficha está por vencer.
const DIAS_AVISO_VENCIMIENTO = 30;
const MILISEGUNDOS_POR_DIA = 24 * 60 * 60 * 1000;

const calcularDiasRestantes = (fechaVencimiento) => {
  if (!esFechaCalendarioValida(fechaVencimiento)) {
    return null;
  }

  const [anio, mes, dia] = fechaVencimiento.split("-").map(Number);

  /* Devuelve un número (timestamp en milisegundos transcurridos desde el 1 de enero de 1970 hasta la fecha indicada) correspondiente a las 00:00:00 UTC (Tiempo Universal Coordinado) del día.
  Ej: anio: 2026, mes: 12, dia: 25 devuelve 1798156800000 (cantidad de milisegundos desde 1970). */
  const vencimientoUTC = Date.UTC(anio, mes - 1, dia);

  /* 1: Se obtiene la fecha actual de la zona horaria local (ej arg UTC-3).
  2: Con hoy.getFullYear(), hoy.getMonth() y hoy.getDate() se extrae qué día de calendario es hoy en la zona horaria local.
  3: Luego esos tres datos se pasan a Date.UTC(...) para obtener también las 00:00:00 UTC del día de hoy. 
  Así ambos valores (vencimientoUTC y hoyUTC) representan la medianoche en la misma escala UTC y no se mezclan horas ni minutos al realizar la comparación. */
  const hoy = new Date();
  const hoyUTC = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());

  /* Ej (hoy 13/12/2026 y vencimiento 25/12/2026):
  1: vencimientoUTC - hoyUTC: 1798156800000 - 1797120000000 = 1036800000 milisegundos.
  2: 1036800000 / 86400000 (MILISEGUNDOS_POR_DIA) = 12.
  3: Se redondea con "Math.round(12)" y da 12 que son los días restantes.*/
  return Math.round((vencimientoUTC - hoyUTC) / MILISEGUNDOS_POR_DIA);
};

const obtenerEstadoVisual = (ficha) => {
  if (ficha.estado === "VENCIDA") {
    return {
      etiqueta: "Vencida",
      color: "danger",
    };
  }

  const diasRestantes = calcularDiasRestantes(ficha.fechaVencimiento);

  if (
    diasRestantes !== null &&
    diasRestantes >= 0 &&
    diasRestantes <= DIAS_AVISO_VENCIMIENTO
  ) {
    return {
      etiqueta: "Por vencer",
      color: "warning",
    };
  }

  return {
    etiqueta: "Vigente",
    color: "success",
  };
};

export function TablaFichasMedicas({
  fichasMedicas = [],
  paginaActual = 0,
  totalPaginas = 0,
  totalElementos = 0,
  registrosPorPagina = 10,
  onCambiarPagina,
  onVerCertificado,
  onRenovarFicha,
}) {
  const indiceInicial =
    totalElementos === 0 ? 0 : paginaActual * registrosPorPagina + 1;

  const indiceFinal = Math.min(
    (paginaActual + 1) * registrosPorPagina,
    totalElementos,
  );

  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content aria-label="Listado de fichas médicas">
          <Table.Header>
            <Table.Column isRowHeader>Alumno</Table.Column>
            <Table.Column>Registro / actualización</Table.Column>
            <Table.Column>Vencimiento</Table.Column>
            <Table.Column>Observaciones</Table.Column>
            <Table.Column>Acciones</Table.Column>
          </Table.Header>

          <Table.Body
            items={fichasMedicas}
            renderEmptyState={() => (
              <p className="py-6 text-center text-sm text-hierro-400">
                No hay fichas médicas que coincidan con los filtros.
              </p>
            )}
          >
            {(ficha) => {
              const estadoVisual = obtenerEstadoVisual(ficha);
              return (
                <Table.Row id={ficha.id}>
                  <Table.Cell>
                    <div className="min-w-36">
                      <p className="text-sm text-hueso">
                        {ficha.alumnoNombre} {ficha.alumnoApellido}
                      </p>

                      <p className="mt-1 text-xs text-hierro-400">
                        DNI: {ficha.alumnoDni || "—"}
                      </p>
                    </div>
                  </Table.Cell>

                  <Table.Cell>
                    <span className="whitespace-nowrap text-sm text-hueso">
                      {formatearFecha(ficha.fechaActualizacion)}
                    </span>
                  </Table.Cell>

                  <Table.Cell>
                    <div className="min-w-32 space-y-2">
                      <p className="whitespace-nowrap text-sm text-hueso">
                        {formatearFecha(ficha.fechaVencimiento)}
                      </p>

                      <Chip variant="soft" color={estadoVisual.color}>
                        {estadoVisual.etiqueta}
                      </Chip>
                    </div>
                  </Table.Cell>

                  <Table.Cell>
                    <TextoExpandible
                      texto={ficha.observaciones}
                      mensajeVacio="Sin observaciones"
                    />
                  </Table.Cell>
                  <Table.Cell>
                    <Dropdown>
                      <Button
                        isIconOnly
                        variant="ghost"
                        size="sm"
                        aria-label={`Acciones de la ficha médica de ${ficha.alumnoNombre} ${ficha.alumnoApellido}`}
                      >
                        <IconDotsVertical size={18} />
                      </Button>

                      <Dropdown.Popover>
                        <Dropdown.Menu
                          onAction={(accion) => {
                            if (accion === "ver-certificado") {
                              onVerCertificado?.(ficha);
                            } else if (accion === "renovar-ficha") {
                              onRenovarFicha?.(ficha);
                            }
                          }}
                        >
                          <Dropdown.Item
                            id="ver-certificado"
                            textValue="Ver certificado"
                          >
                            <IconEye size={16} />
                            <Label>Ver certificado</Label>
                          </Dropdown.Item>
                          <Dropdown.Item
                            id="renovar-ficha"
                            textValue="Renovar ficha"
                          >
                            <IconRefresh size={16} />
                            <Label>Renovar ficha</Label>
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown.Popover>
                    </Dropdown>
                  </Table.Cell>
                </Table.Row>
              );
            }}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>

      {totalPaginas > 1 ? (
        <Table.Footer className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Pagination>
            <Pagination.Summary>
              Mostrando {indiceInicial}-{indiceFinal} de {totalElementos} fichas
              médicas
            </Pagination.Summary>

            <Pagination.Content>
              <Pagination.Item>
                <Pagination.Previous
                  aria-label="Página anterior"
                  isDisabled={paginaActual === 0}
                  onPress={() => onCambiarPagina(Math.max(0, paginaActual - 1))}
                >
                  <Pagination.PreviousIcon />
                </Pagination.Previous>
              </Pagination.Item>

              {Array.from({ length: totalPaginas }, (_, indice) => indice).map(
                (pagina) => (
                  <Pagination.Item key={pagina}>
                    <Pagination.Link
                      aria-label={`Página ${pagina + 1}`}
                      isActive={paginaActual === pagina}
                      onPress={() => onCambiarPagina(pagina)}
                    >
                      {pagina + 1}
                    </Pagination.Link>
                  </Pagination.Item>
                ),
              )}

              <Pagination.Item>
                <Pagination.Next
                  aria-label="Página siguiente"
                  isDisabled={paginaActual === totalPaginas - 1}
                  onPress={() =>
                    onCambiarPagina(
                      Math.min(totalPaginas - 1, paginaActual + 1),
                    )
                  }
                >
                  <Pagination.NextIcon />
                </Pagination.Next>
              </Pagination.Item>
            </Pagination.Content>
          </Pagination>
        </Table.Footer>
      ) : null}
    </Table>
  );
}

export default TablaFichasMedicas;
