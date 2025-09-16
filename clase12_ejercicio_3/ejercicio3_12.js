// Ejercicio 3: Ciclo For
// Consigna:
// Nuestra tarea es contar la cantidad de números impares que hay desde el número 0 hasta un número X (inclusive). Para esto, debes seguir los siguientes pasos:
//1. Solicitar al usuario que ingrese un número X.
//2. Inicializar una variable para contar los números impares.
//3. Utilizar un ciclo for para recorrer los números desde 0 hasta (inclusive).
//4. Dentro del ciclo, verificar si el número es impar.
//5. Si el número es impar, incrementar el contador de números impares.
//6. Al finalizar el ciclo, imprimir en consola la cantidad de números impares encontrados.
//7. Utiliza el operador módulo (%) para verificar si un número es impar.
//8. Ejemplo de Ejecución: Si el usuario ingresa 10, el programa debe imprimir: “La cantidad de números impares desde 0 hasta 10 (inclusive) es: 5”.

let numeroX = prompt("Ingrese un número entero:"); //Declaro variable numeroX
numeroX = parseInt(numero); // Convierto el valor ingresado a número entero con la función parseInt()
let contadorImpares = 0; // Inicializo el contador de números impares en 0

if (isNaN(numero)) { // Verificar que sea un número
  console.log("Ingrese un número válido.");
} else {
  
  for (let i = 0; i <= numero; i++) { // Ciclo for desde 0 hasta el número ingresado, inclusive
    if (i % 2 !== 0) { // Verifico si el número es impar usando el operador módulo
      contadorImpares++; // Incremento el contador de números impares
    }
  }
  
  console.log("La cantidad de números impares desde 0 hasta " + numero + " (inclusive) es: " + contadorImpares); // Imprimo la cantidad de números impares encontrados
}           