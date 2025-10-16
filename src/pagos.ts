type Pago =
  | { metodo: "tarjeta"; numeroTarjeta?: string; cvv?: string }
  | { metodo: "transferencia"; banco?: string; numeroCuenta?: string }
  | { metodo: "efectivo" };

function validarPago(pago: Pago): string {
  if (pago.metodo === "tarjeta") {
    if (!pago.numeroTarjeta || !pago.cvv) {
      return "Faltan datos de la tarjeta (número o CVV).";
    } else {
      return "Pago con tarjeta válido.";
    }
  } else if (pago.metodo === "transferencia") {
    if (!pago.banco || !pago.numeroCuenta) {
      return "Faltan datos de la transferencia (banco o número de cuenta).";
    } else {
      return "Pago por transferencia válido.";
    }
  } else if (pago.metodo === "efectivo") {
    return "Pago en efectivo válido (no requiere datos).";
  } else {
    return "Método de pago no reconocido.";
  }
}

// 3️⃣ Ejemplos de uso
const pago1: Pago = { metodo: "tarjeta", numeroTarjeta: "1234567890123456", cvv: "123" };
const pago2: Pago = { metodo: "transferencia", banco: "Bancolombia", numeroCuenta: "987654321" };
const pago3: Pago = { metodo: "efectivo" };
const pago4: Pago = { metodo: "tarjeta", numeroTarjeta: "1111222233334444" }; 

// 4️⃣ Mostramos los resultados
console.log(validarPago(pago1));
console.log(validarPago(pago2)); 
console.log(validarPago(pago3));
console.log(validarPago(pago4));
