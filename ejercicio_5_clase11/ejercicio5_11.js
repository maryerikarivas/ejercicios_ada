// Ejercicio 5: Encuentra los números pares entre dos valores 
// Consigna:
// Escribe un programa que le pida al usuario dos números enteros (inicio y fin). El
// programa debe mostrar todos los números pares que se encuentran entre esos
// dos valores, incluyendo los límites si son pares. Utiliza un ciclo for para recorrer
// los números entre el inicio y el fin. Si el número inicial es mayor que el final, el
// programa debe mostrar un mensaje indicando que los valores son inválidos.
let inicio = prompt("Ingrese el número inicial (entero):"); // Declaro la primera variable inicio con la función prompt()                                  
let fin = prompt("Ingrese el número final (entero):"); // Declaro la segunda variable fin con la función prompt()
inicio = Number(inicio);
fin = Number(fin);

if (isNaN(inicio) || isNaN(fin) || !Number.isInteger(inicio) || !Number.isInteger(fin)) { // Con isNaN verifico que en el prompt se ingrese un numero entero
  alert("Ingresa números enteros válidos."); // En este ejercicio use alert() para que el mensaje se muestre en pantalla y no en la consola
} else if (inicio > fin) { // Se debe validar que el número inicial no sea mayor que el final
    alert("Los valores son inválidos. El número inicial no puede ser mayor que el número final.");
} else {
    console.log("Números pares entre " + inicio + " y " + fin + ":");
    for (let i = inicio; i <= fin; i++) {
        if (i % 2 === 0) { // Si el resto de la division del numero por 2 es 0, entonces es par
            console.log(i); // Resultado
        }
    }
}