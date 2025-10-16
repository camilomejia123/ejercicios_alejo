interface Usuario {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: "admin" | "editor" | "visitante";
}

function filtrarUsuarios(usuarios: Usuario[]): Usuario[] {
  let resultado: Usuario[] = [];

 
  for (let u of usuarios) {
    if (u.edad >= 18 && u.activo === true && u.rol !== "visitante") {
      resultado.push(u);
    }
  }

  return resultado;
}

const listaUsuarios: Usuario[] = [
  { nombre: "Camilo", edad: 22, activo: true, rol: "admin" },
  { nombre: "Laura", edad: 16, activo: true, rol: "editor" },
  { nombre: "Andrés", edad: 25, activo: false, rol: "editor" },
  { nombre: "Sara", edad: 19, activo: true, rol: "visitante" },
  { nombre: "Paula", edad: 21, activo: true, rol: "editor" }
];

console.log("Usuarios válidos:");
console.log(filtrarUsuarios(listaUsuarios));
