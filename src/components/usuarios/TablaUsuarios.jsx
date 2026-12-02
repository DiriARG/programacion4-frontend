import {
  Button,
  Chip,
  Dropdown,
  Label,
  Pagination,
  Table,
} from "@heroui/react";
import {
  IconDotsVertical,
  IconPencil,
  IconBan,
  IconRefresh,
} from "@tabler/icons-react";

export function TablaUsuarios({
  usuarios = [],
  paginaActual = 0,
  totalPaginas = 0,
  totalElementos = 0,
  registrosPorPagina = 10,
  onCambiarPagina,
  onModificar,
  onCambiarEstado,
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
        <Table.Content aria-label="Listado de usuarios">
          <Table.Header>
            <Table.Column isRowHeader>Nombre</Table.Column>
            <Table.Column>Apellido</Table.Column>
            <Table.Column>DNI</Table.Column>
            <Table.Column>Email</Table.Column>
            <Table.Column>Teléfono</Table.Column>
            <Table.Column>Estado</Table.Column>
            <Table.Column>Acciones</Table.Column>
          </Table.Header>

          <Table.Body
            items={usuarios}
            renderEmptyState={() => (
              <p className="py-6 text-center text-sm text-hierro-400">
                No hay usuarios que coincidan con los filtros.
              </p>
            )}
          >
            {(usuario) => (
              <Table.Row id={usuario.id}>
                <Table.Cell>{usuario.nombre}</Table.Cell>
                <Table.Cell>{usuario.apellido}</Table.Cell>
                <Table.Cell>{usuario.dni}</Table.Cell>
                <Table.Cell>{usuario.email}</Table.Cell>
                <Table.Cell>{usuario.telefono}</Table.Cell>

                <Table.Cell>
                  <Chip
                    variant="soft"
                    color={usuario.activo ? "success" : "danger"}
                  >
                    {usuario.activo ? "Activo" : "Inactivo"}
                  </Chip>
                </Table.Cell>

                <Table.Cell>
                  <Dropdown>
                    <Button
                      isIconOnly
                      variant="ghost"
                      size="sm"
                      aria-label={`Acciones de ${usuario.nombre} ${usuario.apellido}`}
                    >
                      <IconDotsVertical size={18} />
                    </Button>

                    <Dropdown.Popover>
                      <Dropdown.Menu
                        onAction={(accion) => {
                          if (accion === "modificar") {
                            onModificar(usuario);
                          } else if (accion === "desactivar") {
                            onCambiarEstado(usuario, "desactivar");
                          } else if (accion === "reactivar") {
                            onCambiarEstado(usuario, "reactivar");
                          }
                        }}
                      >
                        <Dropdown.Item id="modificar" textValue="Modificar">
                          <IconPencil size={16} />
                          <Label>Modificar</Label>
                        </Dropdown.Item>

                        {usuario.activo ? (
                          <Dropdown.Item id="desactivar" textValue="Desactivar">
                            <IconBan size={16} />
                            <Label>Desactivar</Label>
                          </Dropdown.Item>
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

      {/* La paginación solo aparece cuando hay más de una página. */}
      {totalPaginas > 1 ? (
        <Table.Footer className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Pagination>
            <Pagination.Summary>
              Mostrando {indiceInicial}-{indiceFinal} de {totalElementos}{" "}
              usuarios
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

              {/* Genera los números de las páginas disponibles y crea un control de paginación para cada una. */}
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

export default TablaUsuarios;
