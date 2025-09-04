// Ejercicio 2: Verificar si un número es positivo, negativo o cero
// Enunciado:
//En este ejercicio, practicarás el uso de condicionales (if, else). Escribe un programa en JavaScript que:
//1. Pida al usuario que ingrese un número.
//2. Verifique si el número es positivo, negativo o igual a cero.
//3. Muestre un mensaje indicando cuál es el caso.
//Requisitos:
//Utiliza una estructura de control de flujo (if, else if, else) para hacer las verificaciones.
// Usa parseFloat() para convertir la entrada del usuario a un número.

let numero = prompt("Ingrese un número:"); // Declaro variable numero con la funcion prompt()
numero = parseFloat(numero); // Convertimos el valor a número decimal

if (isNaN(numero)) { // Inicio con un if condicional
    console.log("Ingrese un valor numérico que sea válido.");

} else {

  if (numero > 0) { // Si el numero es mayor a cero = Numero positivo
    console.log("El número es positivo.");
  } else if (numero < 0) { // Si el numero es menor a cero = numero negativo
    console.log("El número es negativo.");
  } else { //Si el numero es cero = cero
    console.log("El número es cero.");
  }
}
