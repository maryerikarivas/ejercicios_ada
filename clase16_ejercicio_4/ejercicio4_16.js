//Ejercicio 4: Calcula la suma total de los números
//Dada una lista de números [1, 2, 3, 4], necesitamos calcular el resultado de
//sumarlos todos juntos. Es decir, deberías obtener 1 + 2 + 3 + 4. Al finalizar,
//imprime el total en la consola.

let numeros = [1, 2, 3, 4]; // Declaro el array con los números
let sumaTotal = 0; // Declaro la variable sumaTotal en 0

for (let i = 0; i < numeros.length; i++) { // Recorro el array con un for
    sumaTotal += numeros[i]; // Sumo cada número al total
}

console.log("La suma total de los números es: " + sumaTotal); // Muestro el resultado en consola