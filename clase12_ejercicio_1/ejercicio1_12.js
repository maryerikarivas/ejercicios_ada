//Ejercicio 1: While
// Consigna:
// Crea un programa que solicite al usuario ingresar números continuamente hasta que el usuario ingrese un número negativo. Luego, imprime la suma
//de todos los números ingresados.  

let suma = 0; // Declaro variable suma en 0
let numero; // Declaro variable numero

while (true) { // Con el while inicio el ciclo infinito
    numero = prompt("Ingrese un número (ingrese un número negativo para finalizar):"); // Solicito al usuario ingresar un número
    numero = Number(numero); // Convierto el valor ingresado a número

    if (isNaN(numero)) { // Con el isNaN verifico si el valor ingresado es un número
        alert("Por favor, ingrese un número válido.");
        continue; // Si no es un número valido, vuelvo al inicio del ciclo
    }

    if (numero < 0) { // Si el número es negativo, salgo del ciclo
        break;
    }

    suma += numero; // Si el número es válido y no es negativo, lo sumo a la variable suma
}

console.log("La suma de todos los números ingresados es: " + suma); // Muestro la suma total en consola