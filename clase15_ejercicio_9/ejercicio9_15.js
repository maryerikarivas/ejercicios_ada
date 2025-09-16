//Ejercicio 9: Eliminar espacios innecesarios
//Tienes la siguiente cadena con espacios adicionales
//" Hola, mundo! "
//Elimina los espacios al inicio y al final y muestra la cadena resultante.

let cadenaConEspacios = "   Hola, mundo!   "; // Declaro la variable cadenaConEspacios con la cadena de caracteres inicial que contiene espacios adicionales  
let cadenaSinEspacios = cadenaConEspacios.trim(); // Con la función trim() elimino los espacios al inicio y al final de la cadena
console.log("Cadena sin espacios innecesarios:", cadenaSinEspacios); // Muestro la cadena resultante en consola 

