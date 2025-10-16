interface CambioUsuario {
  tipo: "nombre" | "correo" | "contrasena";
  fecha: string; 
}


function resumenCambios(cambios: CambioUsuario[]) {

  let resumen = {
    nombre: 0,
    correo: 0,
    contrasena: 0
  };

  for (let cambio of cambios) {
    if (cambio.tipo === "nombre") resumen.nombre++;
    else if (cambio.tipo === "correo") resumen.correo++;
    else if (cambio.tipo === "contrasena") resumen.contrasena++;
  }


  return resumen;
}


const historial: CambioUsuario[] = [
  { tipo: "nombre", fecha: "2025-01-10" },
  { tipo: "correo", fecha: "2025-02-15" },
  { tipo: "contrasena", fecha: "2025-03-01" },
  { tipo: "nombre", fecha: "2025-04-22" },
  { tipo: "contrasena", fecha: "2025-05-10" }
];


console.log("Resumen de cambios del usuario:");
console.log(resumenCambios(historial));
