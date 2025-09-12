// Ejercicio 4: ¿Es par o impar?
// Consigna:
// Los números pueden ser pares o impares. Escribe un programa que le pida al
// usuario un número y determine si es par o impar. Muestra un mensaje
// explicativo indicando qué significa cada caso.

let numero = prompt("Ingrese un número:"); // Declaro variable numero con la funcion prompt()
numero = Number(numero);

if (isNaN(numero)) { // Con isNaN verifico que en el prompt se ingrese un numero entero
  alert("Ingresa un número válido.");
}     else {
      if (numero % 2 === 0) { // Si el resto de la division del numero por 2 es 0, entonces es par
        console.log("El número " + numero + " es Par."); //Resultado
      } else {
        console.log("El número " + numero + " es Impar."); //Resultado
      }
}   