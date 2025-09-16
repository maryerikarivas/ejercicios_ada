//Ejercicio 6: Buscar la última posición de un elemento repetido
//Tienes una lista de números [2, 5, 7, 2, 8, 7]. Encuentra y muestra la última
//posición en la que aparece el número 7.

let numeros = [2, 5, 7, 2, 8, 7]; // Declaro el array numeros con los números iniciales 
let ultimaPosicion7 = numeros.lastIndexOf(7); // Con el método lastIndexOf() busco la última posición del número 7 en el array
console.log("La última posición del número 7 es:", ultimaPosicion7); // Muestro la última posición en consola  