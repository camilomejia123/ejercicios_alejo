
interface Producto {
  id: number;
  nombre: string;
  cantidad: number;
  categoria: "alimentos" | "tecnologia" | "papeleria";
}

function tieneBajoStock(producto: Producto): boolean {
  if (producto.categoria === "alimentos" && producto.cantidad < 20) {
    return true;
  } else if (producto.categoria === "tecnologia" && producto.cantidad < 5) {
    return true;
  } else if (producto.categoria === "papeleria" && producto.cantidad < 50) {
    return true;
  } else {
    return false;
  }
}

const productos: Producto[] = [
  { id: 1, nombre: "Leche", cantidad: 10, categoria: "alimentos" },
  { id: 2, nombre: "Laptop", cantidad: 8, categoria: "tecnologia" },
  { id: 3, nombre: "Bolígrafo", cantidad: 40, categoria: "papeleria" },
  { id: 4, nombre: "Pan", cantidad: 30, categoria: "alimentos" },
  { id: 5, nombre: "Mouse", cantidad: 3, categoria: "tecnologia" }
];

for (let p of productos) {
  if (tieneBajoStock(p)) {
    console.log(p.nombre + " tiene bajo stock (" + p.cantidad + " unidades)");
  }
}
