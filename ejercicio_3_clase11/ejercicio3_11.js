// Ejercicio 3: ¿Sabes contar?
// Consigna:
// Crea un programa que le pida al usuario un número positivo. El programa
// deberá contar desde el 1 hasta ese número e imprimir cada valor en la consola.
// Usa un ciclo for para realizar la tarea.
let numero = prompt("Ingrese un número positivo:"); // Declaro variable numero con la función prompt()
numero = Number(numero);

if (isNaN(numero) || numero <= 0) {  // Con isNaN verifico que en el prompt se ingrese un numero entero. Ademas valido que sea positivo
  alert("Ingresa un número positivo válido."); // En este ejercicio use alert() para que el mensaje se muestre en pantalla y no en la consola
  } else {
    for (let i = 1; i <= numero; i++) { // Si el numero es válido, contamos del 1 al número ingresado
        console.log(i);
  }
}