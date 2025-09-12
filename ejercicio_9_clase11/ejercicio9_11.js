//Ejercicio 9: Cuenta regresiva para el despegue
// Consigna:
// Crea un programa que simule la cuenta regresiva para el lanzamiento de un
// cohete. El programa debe contar desde 10 hasta 0 e imprimir "¡Despegue!" al
//final. Usa un ciclo for para realizar la cuenta regresiva.

console.log("Iniciamos cuenta regresiva para el despegue... Preparados?:");
for (let i = 10; i >= 0; i--) { //Con for comienza el ciclo en 10 hasta 0
    console.log(i); // Imprime el valor actual de i en cada iteración
}
console.log("¡Despegue!"); // Imprime "¡Despegue!" al finalizar la cuenta regresiva cuando i es menor que 0   