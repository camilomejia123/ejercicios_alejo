type Transaccion = {
  monto: number;
  tipo: "ingreso" | "egreso";
  categoria: string;
};

function agruparTransacciones(transacciones: Transaccion[]) {
  let resultado = { ingreso: 0, egreso: 0 };

  
  for (let i = 0; i < transacciones.length; i++) {
    let transaccion = transacciones[i];

    
    if (transaccion.tipo === "ingreso") {
      resultado.ingreso += transaccion.monto;
    }
    
    else if (transaccion.tipo === "egreso") {
      resultado.egreso += transaccion.monto;
    }
  }

  return resultado;
}

let listaTransacciones: Transaccion[] = [
  { monto: 200000, tipo: "ingreso", categoria: "Salario" },
  { monto: 150000, tipo: "ingreso", categoria: "Venta" },
  { monto: 80000, tipo: "egreso", categoria: "Comida" },
  { monto: 100000, tipo: "egreso", categoria: "Transporte" }
];

let totales = agruparTransacciones(listaTransacciones);

console.log("Totales agrupados por tipo:");
console.log(totales);
