interface Tarea {
  id: number;
  descripcion: string;
  completada: boolean;
  estado: "pendiente" | "en_progreso" | "finalizada";
}

function mostrarTareasNoFinalizadas(tareas: Tarea[]): Tarea[] {
  let resultado: Tarea[] = [];

  for (let i = 0; i < tareas.length; i++) {
    if (tareas[i].estado === "pendiente" || tareas[i].estado === "en_progreso") {
      resultado.push(tareas[i]);
    }
  }

  return resultado;
}

let listaTareas: Tarea[] = [
  { id: 1, descripcion: "Hacer el aseo", completada: false, estado: "pendiente" },
  { id: 2, descripcion: "Estudiar para el examen", completada: false, estado: "en_progreso" },
  { id: 3, descripcion: "Enviar el trabajo del SENA", completada: true, estado: "finalizada" }
];

let tareasNoFinalizadas = mostrarTareasNoFinalizadas(listaTareas);

console.log("Tareas sin terminar:");
console.log(tareasNoFinalizadas);
