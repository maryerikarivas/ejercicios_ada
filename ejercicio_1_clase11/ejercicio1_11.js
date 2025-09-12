// Ejercicio 1: ¿Positivo, negativo o cero?
// Consigna:
// Vamos a trabajar con números y aprender a clasificarlos. Escribe un programa que le pida al usuario un número cualquiera. 
// El programa deberá analizar si el
// número ingresado es positivo, negativo o cero. Utiliza estructuras if para
// resolverlo y muestra un mensaje explicativo en cada caso. 

let numero = prompt("Ingrese un número:"); // Declaro variable numero con la funcion prompt()
numero = Number(numero);

if (isNaN(numero)) { // Con isNaN verifico que en el prompt se ingrese un numero entero
  alert("Ingresa un número válido.");
} else {
  if (numero > 0) {
    console.log("El número es Positivo."); //Resultado
  } else if (numero < 0) {
    console.log("El número es Negativo."); //Resultado
  } else {
    console.log("El número es Cero."); //Resultado
  }
}         
