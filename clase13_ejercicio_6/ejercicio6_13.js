//Ejercicio 6: Convertir a minutos
//Crea una función declarada llamada convertirHorasAMinutos que reciba un
//número de horas como parámetro y devuelva el total en minutos.

function convertirHorasAMinutos(horas) { // Declaro la función convertirHorasAMinutos con un parámetro horas
    return horas * 60; // Devuelvo el total en minutos (1 hora = 60 minutos)
}

let horas1 = 3; // Defino un primer número de horas de ejemplo
let minutos1 = convertirHorasAMinutos(horas1); // Llamo a la función con el primer número de horas
console.log(horas1 + " horas son " + minutos1 + " minutos"); // Muestro el resultado en consola

let horas2 = 7.5; // Defino un segundo número de horas de ejemplo
let minutos2 = convertirHorasAMinutos(horas2); // Llamo a la función con el segundo número de horas
console.log(horas2 + " horas son " + minutos2 + " minutos"); // Muestro el resultado en consola