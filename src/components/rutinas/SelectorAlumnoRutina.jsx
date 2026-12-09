import {
  Autocomplete,
  Button,
  Label,
  ListBox,
  SearchField,
  useFilter,
} from "@heroui/react";

export function SelectorAlumnoRutina({
  alumnos = [],
  // Recibe un arreglo con los IDs (como string) de los alumnos activos seleccionados.
  value = [],
  onChange,
  onBlur,
  error,
  isPending = false,
  isError = false,
  isDisabled = false,
  onRetry,
}) {
  // Proporciona una función de búsqueda que encuentra coincidencias sin distinguir entre mayúsculas, minúsculas ni acentros (se utiliza en el Autocomplete).
  const { contains } = useFilter({ sensitivity: "base" });

  const sinAlumnos = alumnos.length === 0;
  /* El Autocomplete en modo múltiple necesita recibir siempre un arreglo.
  Si value todavía no esta inicializado o no tiene el formato esperado, se utiliza un arreglo vacío para evitar errores al mostrar las selecciones. */
  const alumnosSeleccionados = Array.isArray(value) ? value : [];

  return (
    <div className="space-y-2">
      <Autocomplete
        className="w-full"
        variant="secondary"
        selectionMode="multiple"
        placeholder={
          isPending
            ? "Cargando alumnos..."
            : isError
              ? "No se pudieron cargar los alumnos"
              : sinAlumnos
                ? "No hay alumnos activos"
                : "Buscá por nombre, apellido o DNI"
        }
        name="alumnoIds"
        value={alumnosSeleccionados}
        onChange={(valores) =>
          onChange(Array.isArray(valores) ? valores.map(String) : [])
        }
        onBlur={onBlur}
        isRequired
        isInvalid={Boolean(error)}
        isDisabled={isDisabled || isPending || isError || sinAlumnos}
      >
        <Label className="font-titulos text-xs tracking-[0.2em] text-hierro-200 uppercase">
          Alumnos
        </Label>

        <Autocomplete.Trigger>
          <Autocomplete.Value>
            {({ isPlaceholder, defaultChildren }) =>
              isPlaceholder
                ? defaultChildren
                : `${alumnosSeleccionados.length} ${
                    alumnosSeleccionados.length === 1
                      ? "alumno seleccionado"
                      : "alumnos seleccionados"
                  }`
            }
          </Autocomplete.Value>

          <Autocomplete.ClearButton />
          <Autocomplete.Indicator />
        </Autocomplete.Trigger>

        <Autocomplete.Popover>
          <Autocomplete.Filter filter={contains}>
            <SearchField aria-label="Buscar alumnos por nombre, apellido o DNI">
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="Buscar alumno..." />
              </SearchField.Group>
            </SearchField>

            <ListBox>
              {alumnos.map((alumno) => {
                const nombreCompleto = `${alumno.nombre} ${alumno.apellido}`;

                const textoAlumno = alumno.dni
                  ? `${nombreCompleto} · DNI ${alumno.dni}`
                  : nombreCompleto;

                return (
                  <ListBox.Item
                    key={alumno.id}
                    id={String(alumno.id)}
                    textValue={textoAlumno}
                  >
                    <div className="flex flex-col">
                      <span className="text-sm text-hueso">
                        {nombreCompleto}
                      </span>

                      <span className="text-xs text-hierro-400">
                        DNI: {alumno.dni || "—"}
                      </span>
                    </div>

                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                );
              })}
            </ListBox>
          </Autocomplete.Filter>
        </Autocomplete.Popover>
      </Autocomplete>

      {error ? (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : null}

      {isPending ? (
        <p className="text-xs text-hierro-400">Cargando alumnos activos...</p>
      ) : isError ? (
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs text-hierro-400">
            No se pudieron consultar los alumnos activos.
          </p>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            onPress={onRetry}
            isDisabled={isDisabled}
          >
            Reintentar
          </Button>
        </div>
      ) : sinAlumnos ? (
        <p className="text-xs text-hierro-400">
          No hay alumnos activos disponibles para crear una rutina.
        </p>
      ) : null}
    </div>
  );
}

export default SelectorAlumnoRutina;
