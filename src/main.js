export function addTwoNumbers(a, b) {
  // Funciones matemáticas
function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "No se puede dividir entre cero";
  }
  return a / b;
}

// Pedir al usuario dos números
const num1 = parseFloat(("Ingresa el primer número:"));
const num2 = parseFloat(("Ingresa el segundo número:"));

// Mostrar menú de operaciones
const operacion = +prompt(("¿Qué operación deseas realizar? (sumar, restar, multiplicar, dividir)"));

let resultado;

// Estructura de control para elegir la operación
switch (operacion) {
  case "sumar":
    resultado = sumar(num1, num2);
    break;
  case "restar":
    resultado = restar(num1, num2);
    break;
  case "multiplicar":
    resultado = multiplicar(num1, num2);
    break;
  case "dividir":
    resultado = dividir(num1, num2);
    break;
  default:
    resultado = "Operación no válida";
}

// Mostrar el resultado
console.log("Resultado:", resultado);

}
