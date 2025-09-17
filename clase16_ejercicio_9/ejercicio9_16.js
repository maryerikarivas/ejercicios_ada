//Ejercicio 9: Cuenta la cantidad total de letras en una lista de palabras
//Imagina que tienes una lista de palabras ['sol', 'luna', 'estrella']. Queremos
//saber cuántas letras hay en total entre todas las palabras. Por ejemplo, 'sol'
//tiene 3 letras, 'luna' tiene 4, y 'estrella' tiene 8. La suma total debería ser 15.

let palabras = ['sol', 'luna', 'estrella']; // Declaro el array con las palabras
let totalLetras = 0; // Declaro la variable para almacenar el total de letras

for (let i = 0; i < palabras.length; i++) { // Recorro el array con un for
    totalLetras += palabras[i].length; // Sumo la cantidad de letras de cada palabra al total
}

console.log("La cantidad total de letras en las palabras es: " + totalLetras); // Muestro el total en consola       