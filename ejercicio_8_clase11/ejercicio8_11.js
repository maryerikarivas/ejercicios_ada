// Ejercicio 8: Encuentra los múltiplos de un número
//Consigna:
//Escribe un programa que le pida al usuario un número entero positivo y
//muestre todos los múltiplos de ese número entre 1 y 100. Utiliza un ciclo for
//para resolverlo. 
let numero = prompt("Ingrese un número entero positivo:"); // Declaro variable numero con la función prompt()
numero = Number(numero);    

if (isNaN(numero) || !Number.isInteger(numero) || numero <= 0) { // Con isNaN verifico que en el prompt se ingrese un numero entero y positivo
    alert("Ingresa un número entero positivo válido."); // En este ejercicio use alert() para que el mensaje se muestre en pantalla y no en la consola
    } else {            

        console.log("El Múltiplo de " + numero + " entre 1 y 100 es:");
        for (let i = 1; i <= 100; i++) { // El numero debe ser menor o igual a 100
            if (i % numero === 0) { // Si el resto de la division del numero por el input es 0, entonces es multiplo
                console.log(i); // Resultado en consola
            }
        }
    } 