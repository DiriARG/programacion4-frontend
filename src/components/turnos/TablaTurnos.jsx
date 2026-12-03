import {
  Button,
  Chip,
  Dropdown,
  Label,
  Pagination,
  Table,
} from "@heroui/react";
import {
  IconBan,
  IconDotsVertical,
  IconEye,
  IconPencil,
  IconRefresh,
  IconUserPlus,
} from "@tabler/icons-react";

import {
  formatearDiaSemana,
  formatearHora,
} from "../../utils/formatearDiaYHora";

export function TablaTurnos({
  turnos = [],
  paginaActual = 0,
  totalPaginas = 0,
  totalElementos = 0,
  registrosPorPagina = 10,
  onCambiarPagina,
  onVerDetalle,
  onModificar,
  onCambiarEstado,
  onInscribirAlumno,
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
        <Table.Content aria-label="Listado de turnos">
          <Table.Header>
            <Table.Column isRowHeader>Clase</Table.Column>
            <Table.Column>Profesor</Table.Column>
            <Table.Column>Día</Table.Column>
            <Table.Column>Horario</Table.Column>
            <Table.Column>Estado</Table.Column>
            <Table.Column>Acciones</Table.Column>
          </Table.Header>

          <Table.Body
            items={turnos}
            renderEmptyState={() => (
              <p className="py-6 text-center text-sm text-hierro-400">
                No hay turnos que coincidan con los filtros.
              </p>
            )}
          >
            {(turno) => (
              <Table.Row id={turno.id}>
                <Table.Cell>{turno.nombreClase}</Table.Cell>

                <Table.Cell>
                  {turno.profesorNombre} {turno.profesorApellido}
                </Table.Cell>

                <Table.Cell>{formatearDiaSemana(turno.diaSemana)}</Table.Cell>

                <Table.Cell>
                  <span className="whitespace-nowrap">
                    {formatearHora(turno.horaInicio)} -{" "}
                    {formatearHora(turno.horaFin)}
                  </span>
                </Table.Cell>

                <Table.Cell>
                  <Chip
                    variant="soft"
                    color={turno.activo ? "success" : "danger"}
                  >
                    {turno.activo ? "Activo" : "Inactivo"}
                  </Chip>
                </Table.Cell>

                <Table.Cell>
                  <Dropdown>
                    <Button
                      isIconOnly
                      variant="ghost"
                      size="sm"
                      aria-label={`Acciones del turno ${turno.nombreClase}`}
                    >
                      <IconDotsVertical size={18} />
                    </Button>

                    <Dropdown.Popover>
                      <Dropdown.Menu
                        onAction={(accion) => {
                          if (accion === "ver-detalle") {
                            onVerDetalle(turno);
                          } else if (accion === "modificar") {
                            onModificar(turno);
                          } else if (accion === "desactivar") {
                            onCambiarEstado(turno, "desactivar");
                          } else if (accion === "reactivar") {
                            onCambiarEstado(turno, "reactivar");
                          } else if (accion === "inscribir-alumno") {
                            onInscribirAlumno(turno);
                          }
                        }}
                      >
                        <Dropdown.Item id="ver-detalle" textValue="Ver detalle">
                          <IconEye size={16} />
                          <Label>Ver detalle</Label>
                        </Dropdown.Item>

                        {turno.activo ? (
                          <>
                            <Dropdown.Item id="modificar" textValue="Modificar">
                              <IconPencil size={16} />
                              <Label>Modificar</Label>
                            </Dropdown.Item>

                            <Dropdown.Item
                              id="inscribir-alumno"
                              textValue="Inscribir alumno"
                            >
                              <IconUserPlus size={16} />
                              <Label>Inscribir alumno</Label>
                            </Dropdown.Item>

                            <Dropdown.Item
                              id="desactivar"
                              textValue="Desactivar"
                            >
                              <IconBan size={16} />
                              <Label>Desactivar</Label>
                            </Dropdown.Item>
                          </>
                        ) : (
                          <Dropdown.Item id="reactivar" textValue="Reactivar">
                            <IconRefresh size={16} />
                            <Label>Reactivar</Label>
                          </Dropdown.Item>
                        )}
                      </Dropdown.Menu>
                    </Dropdown.Popover>
                  </Dropdown>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>

      {totalPaginas > 1 ? (
        <Table.Footer className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Pagination>
            <Pagination.Summary>
              Mostrando {indiceInicial}-{indiceFinal} de {totalElementos} turnos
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

export default TablaTurnos;
