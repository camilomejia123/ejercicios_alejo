type Unidad = "cm" | "m" | "km" | "in" | "ft";


function convertir(valor: number, desde: Unidad, hasta: Unidad): number | string {
  if (valor < 0) {
    return "El valor no puede ser negativo.";
  }


  let valorEnMetros: number;

  switch (desde) {
    case "cm":
      valorEnMetros = valor / 100;
      break;
    case "m":
      valorEnMetros = valor;
      break;
    case "km":
      valorEnMetros = valor * 1000;
      break;
    case "in":
      valorEnMetros = valor * 0.0254;
      break;
    case "ft":
      valorEnMetros = valor * 0.3048;
      break;
    default:
      return "Unidad de origen no válida.";
  }

  let resultado: number;

  switch (hasta) {
    case "cm":
      resultado = valorEnMetros * 100;
      break;
    case "m":
      resultado = valorEnMetros;
      break;
    case "km":
      resultado = valorEnMetros / 1000;
      break;
    case "in":
      resultado = valorEnMetros / 0.0254;
      break;
    case "ft":
      resultado = valorEnMetros / 0.3048;
      break;
    default:
      return "Unidad de destino no válida.";
  }

  return resultado;
}


console.log("10 metros a centímetros:", convertir(10, "m", "cm"));
console.log("1000 centímetros a metros:", convertir(1000, "cm", "m"));
console.log("5 kilómetros a pies:", convertir(5, "km", "ft"));
console.log("25 pulgadas a metros:", convertir(25, "in", "m"));
console.log("3 metros a kilómetros:", convertir(3, "m", "km"));
