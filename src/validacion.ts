interface CampoFormulario {
  nombre: string;
  tipo: "texto" | "numero" | "email";
  valor: string | number;
}


function validarCampos(campos: CampoFormulario[]): string[] {
  let camposInvalidos: string[] = [];


  for (let i = 0; i < campos.length; i++) {
    let campo = campos[i];


    if (campo.tipo === "texto") {
      if (typeof campo.valor !== "string" || campo.valor.trim() === "") {
        camposInvalidos.push(campo.nombre);
      }
    } 
    else if (campo.tipo === "numero") {
      if (typeof campo.valor !== "number" || isNaN(campo.valor)) {
        camposInvalidos.push(campo.nombre);
      }
    } 
    else if (campo.tipo === "email") {
      if (typeof campo.valor !== "string" || !campo.valor.includes("@")) {
        camposInvalidos.push(campo.nombre);
      }
    }
  }

  return camposInvalidos;
}


let listaCampos: CampoFormulario[] = [
  { nombre: "nombre", tipo: "texto", valor: "Camilo" },
  { nombre: "edad", tipo: "numero", valor: 22 },
  { nombre: "correo", tipo: "email", valor: "mejiacamilo397@gmail.com" },
  { nombre: "telefono", tipo: "numero", valor: "no aplica" } 
];


let invalidos = validarCampos(listaCampos);

if (invalidos.length > 0) {
  console.log("Campos inválidos encontrados:");
  console.log(invalidos);
} else {
  console.log("Todos los campos son válidos.");
}
