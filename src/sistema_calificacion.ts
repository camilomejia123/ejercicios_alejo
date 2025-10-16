interface Calificacion {
  estudianteId: number;
  materia: string;
  categoria: "tareas" | "quices" | "examen";
  nota: number;
}


function calcularPromedioPorCategoria(calificaciones: Calificacion[], id: number) {

  let delEstudiante = calificaciones.filter(c => c.estudianteId === id);


  let resumen: any = {
    tareas: { total: 0, cantidad: 0 },
    quices: { total: 0, cantidad: 0 },
    examen: { total: 0, cantidad: 0 }
  };


  for (let c of delEstudiante) {
    resumen[c.categoria].total += c.nota;
    resumen[c.categoria].cantidad++;
  }


  let promedios = {
    tareas: resumen.tareas.cantidad > 0 ? resumen.tareas.total / resumen.tareas.cantidad : 0,
    quices: resumen.quices.cantidad > 0 ? resumen.quices.total / resumen.quices.cantidad : 0,
    examen: resumen.examen.cantidad > 0 ? resumen.examen.total / resumen.examen.cantidad : 0
  };

  return promedios;
}


const lista: Calificacion[] = [
  { estudianteId: 1, materia: "Matemáticas", categoria: "tareas", nota: 4.0 },
  { estudianteId: 1, materia: "Matemáticas", categoria: "quices", nota: 3.5 },
  { estudianteId: 1, materia: "Matemáticas", categoria: "examen", nota: 4.5 },
  { estudianteId: 2, materia: "Matemáticas", categoria: "tareas", nota: 2.8 },
  { estudianteId: 1, materia: "Español", categoria: "tareas", nota: 5.0 },
  { estudianteId: 1, materia: "Español", categoria: "quices", nota: 4.0 }
];


console.log("Promedios del estudiante 1:");
console.log(calcularPromedioPorCategoria(lista, 1));
