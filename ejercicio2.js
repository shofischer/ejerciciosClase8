//Ejercicio 2: Verificar si un número es positivo, negativo o cero
//Enunciado:
//En este ejercicio, practicarás el uso de condicionales (if, else). Escribe un
//programa en JavaScript que:
//1. Pida al usuario que ingrese un número.
//2. Verifique si el número es positivo, negativo o igual a cero.
//3. Muestre un mensaje indicando cuál es el caso.
//Requisitos:
// Utiliza una estructura de control de flujo (if, else if, else) para hacer las
//verificaciones.
// Usa parseFloat() para convertir la entrada del usuario a un número.
const prompt = require('prompt-sync')();
//1 ingresar numero
let numero = prompt("Por favor, ingresa un número: ");
numero = parseFloat(numero);
//2 verificar si es positivo, negativo o cero
if (numero > 0) {
respuesta = 'El numero es positivo.'} else if (numero < 0) {
    respuesta = 'El número es negativo.';
} else {
    respuesta = 'El número es cero.';
}
//3 mostrar mensaje correspondiente
console.log(respuesta);
