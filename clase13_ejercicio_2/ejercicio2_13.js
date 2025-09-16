// Ejercicio 2: Número mayor (función expresada)
// Crea una función expresada llamada encontrarMayor que reciba dos números como parámetros y devuelva el número mayor.   

const encontrarMayor = function(num1, num2) { // Declaro la función expresada con dos parámetros: num1 y num2       

    if (num1 > num2) { // Comparo los dos números
        return num1; // Si num1 es mayor, lo devuelvo
    }       

    return num2; // Si num2 es mayor o son iguales, devuelvo num2
}

let numero1 = 8; // Defino un primer número de ejemplo
let numero2 = 15; // Defino un segundo número de ejemplo
let mayor = encontrarMayor(numero1, numero2); // Llamo a la función con los dos números
console.log("El número mayor entre " + numero1 + " y " + numero2 + " es: " + mayor); // Muestro el resultado en consola     

