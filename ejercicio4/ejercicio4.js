// Ejercicio 4: Determinar si un número es par o impar

// Enunciado:
// En este ejercicio, aprenderás a utilizar operadores aritméticos y condicionales.
// Debes escribir un programa que:
// 1. Solicite al usuario que ingrese un número entero.
// 2. Determine si el número es par o impar.
// 3. Muestre un mensaje indicando si el número es par o impar.
// Requisitos:
// Utiliza el operador módulo (%) para comprobar si el número es divisible por 2.
// Usa una estructura if-else para mostrar el mensaje adecuado.


let numero = prompt("Ingrese un número entero:"); //Declaro variable numero entero
numero = parseInt(numero);

if (isNaN(numero)) { // Verificar que sea un número
  console.log("Ingrese un número válido.");
} else {
  
  if (numero % 2 === 0) { // Usar el operador módulo para saber si es par o impar
    console.log("El número " + numero + " es Par."); //Resultado en consola si numero = par
  } else {
   console.log("El número " + numero + " es Impar."); // Resultado en consola si el numero = impar
  }
}