// Ejercicio 3: Suma de dos números ingresados por el usuario

//Enunciado:
//Este ejercicio te ayudará a practicar la entrada de datos y el uso de operadores aritméticos. Escribe un programa que:
//1. Pida al usuario que ingrese dos números.
//2. Sume ambos números.
//3. Muestre el resultado de la suma.
//Requisitos:
// Utiliza prompt() para recibir los números.
// Utiliza parseFloat() para convertir las entradas a números.
// Almacena los resultados en variables adecuadas y muestra el resultado.


let numero1 = prompt("Ingrese el primer número:"); //Declaro variable 1
let numero2 = prompt("Ingrese el segundo número:"); //Declaro variable 2

numero1 = parseFloat(numero1);
numero2 = parseFloat(numero2);

let suma = numero1 + numero2; // Calculamos la suma de los numero ingresados
console.log("La suma de " + numero1 + " + " + numero2 + " es: " + suma); // Mostramos el resultado