//Ejercicio 5: Concatenar nombres (función expresada)
//Crea una función expresada llamada concatenarNombres que reciba dos
//nombres (nombre y apellido) como parámetros y devuelva el nombre
//completo concatenado.

const concatenarNombres = function(nombre, apellido) { // Declaro la función expresada concatenarNombres con dos parámetros: nombre y apellido
    return nombre + " " + apellido; // Devuelvo el nombre completo concatenado con un espacio en medio
}

let nombre1 = "Marye"; // Defino un primer nombre de ejemplo
let apellido1 = "Rivas"; // Defino un primer apellido de ejemplo
let nombreCompleto1 = concatenarNombres(nombre1, apellido1); // Llamo a la función con el primer nombre y apellido
console.log("El nombre completo es: " + nombreCompleto1); // Muestro el resultado en consola

let nombre2 = "Liam"; // Defino un segundo nombre de ejemplo
let apellido2 = "Martinez"; // Defino un segundo apellido de ejemplo
let nombreCompleto2 = concatenarNombres(nombre2, apellido2); // Llamo a la función con el segundo nombre y apellido
console.log("El nombre completo es: " + nombreCompleto2); // Muestro el resultado en consola