// Ejercicio 4: Ciclo For - Array
// Consigna:
// Crear un programa que permita registrar las notas de varios estudiantes usando arrays y mostrarlas por pantalla:
// 1. Crear un array para almacenar las notas.
// 2. Define un array vacío llamado notas donde almacenaremos las notas de los estudiantes.
// 3. Pide al usuario que ingrese las notas de varios estudiantes una por una utilizando el método prompt.
// 4. Usa un bucle for para solicitar las notas y asignarlas directamente a posiciones específicas del array notas.
// 5. Imprime en consola las notas ingresadas usando el array notas.

let notas = []; // Defino un array vacío llamado notas                  

for (let i = 0; i < 5; i++) { // Uso un bucle for para solicitar las notas y asignarlas directamente a posiciones específicas del array notas
    let nota = prompt("Ingrese la nota del estudiante " + (i + 1) + ":"); // Solicito las notas al usuario
    nota = Number(nota); // Convierto la nota a número

    if (isNaN(nota) || nota < 0 || nota > 10) { // Verifico que la nota sea un número válido entre 0 y 10
        console.log("Por favor, ingrese una nota válida entre 0 y 10.");
        i--; // Decremento i para repetir la iteración actual si la nota es inválida
    } else {
        notas[i] = nota; // Asigno la nota al array en la posición i
    }
}

console.log("Las notas ingresadas son:"); // Imprimo en consola las notas ingresadas usando el array notas
for (let i = 0; i < notas.length; i++) { // Recorro el array notas para imprimir las notas ingresadas
    console.log("Estudiante " + (i + 1) + ": " + notas[i]); //Imprimo la nota del estudiante i+1, para que empiece desde 1 y no desde 0.
}