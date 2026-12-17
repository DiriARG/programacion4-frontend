// Calcula el orden de un ejercicio dentro de los ejercicios asignados al mismo día de la semana.
export const calcularOrdenEnDia = (ejercicios, indice) => {
  // Obtiene el día del ejercicio cuyo orden se quiere calcular.
  const diaSemana = ejercicios[indice]?.diaSemana;

  if (!diaSemana) {
    return null;
  }

  return (
    ejercicios
      // "slice" no incluye la posición final, por eso se suma 1 al índice para así obtener desde el primer ejercicio hasta el actual inclusive.
      .slice(0, indice + 1)
      // Conserva solamente los ejercicios que tienen el mismo día que el actual, el .length devuelve la posición del ejercicio dentro de ese día.
      .filter((ejercicio) => ejercicio?.diaSemana === diaSemana).length
  );
};
