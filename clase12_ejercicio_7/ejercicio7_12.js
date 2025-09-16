// Ejercicio 7: Matriz 5x5
// Consigna:
// Declara una variable que contenga una matriz de 5x5 llena de puros números enteros y positivos. Luego, escribe un algoritmo para sumar todos
// los números en la matriz.


let matriz = [ // Declaro la matriz 5x5 con los números     
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15],
    [16, 17, 18, 19, 20],
    [21, 22, 23, 24, 25],
];

let suma = 0; // Declaro la variable suma en 0

for (let i = 0; i < matriz.length; i++) { // Recorro las filas
    for (let j = 0; j < matriz[i].length; j++) { // Recorro las columnas de cada fila
        suma += matriz[i][j]; // Sumo todos los números de la matriz
    }
}
console.log("La suma de todos los números en la matriz es: " + suma); // Muestro el resultado en consola    