//Ejercicio 10: Construye una frase a partir de una lista de palabras
//Dada la lista ['Me', 'gusta', 'aprender', 'JavaScript'], queremos construir una
//frase completa concatenando cada palabra en orden, separadas por
//espacios. Al final, deberíamos obtener el texto 'Me gusta aprender JavaScript'.

let palabras = ['Me', 'gusta', 'aprender', 'JavaScript']; // Declaro el array con las palabras que seran construidas
let frase = ""; // Declaro la variable frase para almacenar la frase construida

for (let i = 0; i < palabras.length; i++) { // Recorro el array con un for
    frase += palabras[i];                   
    if (i < palabras.length - 1) { // Agrego un espacio entre palabras, excepto después de la última
        frase += " ";
    }
}

console.log(frase); // Muestro la frase construida en consola       