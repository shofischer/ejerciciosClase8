//Ejercicio 3: Suma de dos números ingresados por el usuario
//Enunciado:
//Este ejercicio te ayudará a practicar la entrada de datos y el uso de operadores
//aritméticos. Escribe un programa que:
//1. Pida al usuario que ingrese dos números.
//2. Sume ambos números.
//3. Muestre el resultado de la suma.
//Requisitos:
// Utiliza prompt() para recibir los números.
// Utiliza parseFloat() para convertir las entradas a números.
// Almacena los resultados en variables adecuadas y muestra el resultado.
const prompt = require('prompt-sync')();
//1. ingresar numeros
let numero1 = prompt("Por favor, ingresa el primer número: ");
let numero2 = prompt("Por favor, ingresa el segundo número: ");
//2. convertimos con parseFloat
numero1 = parseFloat(numero1);
numero2 = parseFloat(numero2);
//3. almaceno en otra variable
let suma = numero1 + numero2;
//4. muestro el resultado
console.log("La suma de los dos números es: " + suma);
