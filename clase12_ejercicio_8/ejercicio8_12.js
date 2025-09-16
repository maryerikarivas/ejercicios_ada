//Ejercicio 8: Rojo y Verde
//Consigna:
//Para este ejercicio vamos a generar dos funciones:
//a) Una va a sumar los valores en la diagonal marcada en rojo.
//b) La otra va a marcar los valores de la diagonal marcada en verde.
//Ambas funciones deben devolver un resultado único. Rojo: 505
//Verde 505


let matriz = [ // Declaro la matriz con los números 
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],        
    [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    [21, 22, 23, 24, 25, 26, 27, 28, 29, 30],       
    [31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
    [41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
    [51, 52, 53, 54, 55, 56, 57, 58, 59, 60],
    [61, 62, 63, 64, 65, 66, 67, 68, 69, 70],
    [71, 72, 73, 74, 75, 76, 77, 78, 79, 80],
    [81, 82, 83, 84, 85, 86, 87, 88, 89, 90],
    [91, 92, 93, 94, 95, 96, 97, 98, 99, 100],
];

function sumarDiagonalRoja(matriz) {
    let sumaRoja = 0; // Declaro la variable sumaRoja en 0
    for (let i = 0; i < matriz.length; i++) { // Recorro las filas
        for (let j = 0; j < matriz[i].length; j++) { // Recorro las columnas de cada fila
            if (i === j) { // Verifico si estoy en la diagonal roja (donde el índice de fila es igual al índice de columna)
                sumaRoja += matriz[i][j]; // Sumo el valor a sumaRoja
            }
        }
    }
    return sumaRoja; // Devuelvo la suma de la diagonal roja
}

function sumarDiagonalVerde(matriz) {
    let sumaVerde = 0; // Declaro la variable sumaVerde en 0
    let n = matriz.length; // Obtengo el tamaño de la matriz (asumo que es cuadrada)
    for (let i = 0; i < n; i++) { // Recorro las filas
        let j = n - 1 - i;          // Calculo el índice de columna para la diagonal verde
        sumaVerde += matriz[i][j]; // Sumo el valor a sumaVerde
    }
    return sumaVerde; // Devuelvo la suma de la diagonal verde
}

let resultadoRoja = sumarDiagonalRoja(matriz); // Llamo a la función para sumar la diagonal roja
let resultadoVerde = sumarDiagonalVerde(matriz); // Llamo a la función para sumar la diagonal verde

console.log("La suma de la diagonal roja es: " + resultadoRoja); // Muestro el resultado de la diagonal roja en consola
console.log("La suma de la diagonal verde es: " + resultadoVerde); // Muestro el resultado de la diagonal verde en consola