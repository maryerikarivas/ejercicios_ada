//Ejercicio 2: Filtra los números pares de una lista
//Tienes una lista con varios números: [1, 2, 3, 4, 5, 6]. Queremos separar y
//guardar únicamente los números pares en una nueva lista. Los números
//pares son aquellos que se pueden dividir entre 2 sin dejar residuo. Una vez
//que hayas creado la nueva lista, muéstrala en la consola.

let numeros = [1, 2, 3, 4, 5, 6]; // Declaro el array con los números originales
let numerosPares = []; // Declaro un nuevo array vacío para almacenar los números pares

for (let i = 0; i < numeros.length; i++) { // Recorro el array original
    if (numeros[i] % 2 === 0) { // Si el resto de la division del numero por 2 es 0, entonces es par
        numerosPares.push(numeros[i]); // Agrego el número par al nuevo array
    }
}

console.log("Array original: " + numeros); // Muestro el array original en consola
console.log("Array de números pares: " + numerosPares); // Muestro el array con los números pares en consola    