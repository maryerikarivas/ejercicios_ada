// Ejercicio 5: Uso de Arrays y Condicionales
// Consigna:
// Crea un programa que solicite al usuario ingresar 5 nombres y los almacene en un array. Luego, solicita al usuario ingresar un nombre y
// verifica si ese nombre se encuentra en el array. (Pueden desglosar en pasos el código si eso les facilita su desarrollo)

let nombres = []; // Declaro un array vacío para almacenar los nombres      

for (let i = 0; i < 5; i++) { // Uso un ciclo for para pedir 5 nombres
    let nombre = prompt("Ingrese el nombre " + (i + 1) + ":"); // Solicito al usuario ingresar un nombre
    nombres.push(nombre); // Agrego el nombre al array usando push()
}

let nombreBuscar = prompt("Ingrese un nombre para buscar en la lista:"); // Solicito al usuario ingresar un nombre para buscar

if (nombres.includes(nombreBuscar)) { // Uso includes() para verificar si el nombre está en el array
    console.log("El nombre " + nombreBuscar + " se encuentra en la lista."); // Si el nombre está en el array, muestro el mensaje en consola
} else {
    console.log("El nombre " + nombreBuscar + " no se encuentra en la lista."); // Si el nombre no está en el array, muestro el mensaje en consola
}