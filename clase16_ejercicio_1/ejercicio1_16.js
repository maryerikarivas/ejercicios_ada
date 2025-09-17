//Ejercicio 1: Crea un nuevo array con los cuadrados de los números
//Imagina que tienes una lista de números, como [2, 4, 6, 8]. Tu objetivo es
//crear una nueva lista donde cada número de la lista original se haya
//transformado en su cuadrado. Por ejemplo, el número 2 debería convertirse
//en 4, el número 4 en 16, y así sucesivamente. Al final, imprime la nueva lista.

let numeros = [2, 4, 6, 8]; // Declaro el array con los números originales
let cuadrados = []; // Declaro un nuevo array vacío para almacenar los cuadrados

for (let i = 0; i < numeros.length; i++) { // Recorro el array original
    let cuadrado = numeros[i] * numeros[i]; // Calculo el cuadrado del número actual
    cuadrados.push(cuadrado); // Agrego el cuadrado al nuevo array
}

console.log("Array original: " + numeros); // Muestro el array original en consola
console.log("Array de cuadrados: " + cuadrados); // Muestro el array con los cuadrados en consola  