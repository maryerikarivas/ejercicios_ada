// Ejercicio 6: La tabla de multiplicar
// Consigna:
// Crea un programa que le pida al usuario un número y luego imprima su tabla de
// multiplicar desde el 1 hasta el 10. Usa un ciclo for.

let numero = prompt("Ingrese un número para ver su tabla de multiplicar:"); // Declaro variable numero con la función prompt()
numero = Number(numero);                                    
if (isNaN(numero)) {  // Con isNaN verifico que en el prompt se ingrese un numero
  alert("Ingresa un número válido."); // En este ejercicio use alert() para que el mensaje se muestre en pantalla y no en la consola
  } else {
    console.log("Tabla de multiplicar del " + numero + ":");
    for (let i = 1; i <= 10; i++ ) { //El numero debe ser menor o igual a 10  y si el numero es válido, se muestra la tabla de multiplicar del 1 al 10
        let resultado = numero * i;
        console.log(numero + " x " + i + " = " + resultado); // Resultado en consola
  }             
}

//i++