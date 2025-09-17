//Ejercicio 3: Encuentra el primer número mayor a 10
//Tienes una lista de números [5, 8, 12, 20, 3]. Queremos encontrar el primer
//número de la lista que sea mayor a 10. Recuerda que el resultado debe ser
//únicamente el primer número que cumpla esta condición, no todos los
//números que lo hagan.

let numeros = [5, 8, 12, 20, 3]; // Declaro el array con los números originales 
let primerMayorA10 = null; // Declaro una variable para almacenar el primer número mayor a 10

for (let i = 0; i < numeros.length; i++) { // Recorro el array original
    if (numeros[i] > 10) { // Si el número actual es mayor a 10
        primerMayorA10 = numeros[i]; // Asigno el valor a la variable
        break; // Salgo del ciclo para asegurarme de que solo se capture el primer número mayor a 10
    }
}

if (primerMayorA10 !== null) { // Verifico si se encontró un número mayor a 10
    console.log("El primer número mayor a 10 es: " + primerMayorA10); // Muestro el resultado en consola
} else {
    console.log("No hay números mayores a 10 en la lista."); // Mensaje si no se encuentra ningún número mayor a 10
} 