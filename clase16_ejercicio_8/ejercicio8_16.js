//Ejercicio 8: Busca un nombre específico
//Tienes una lista de nombres ['Carlos', 'Daniel', 'Laura', 'Ana']. Queremos
//saber si el nombre 'Laura' está presente en la lista y, si lo está, deberías devolverlo.

let nombres = ['Carlos', 'Daniel', 'Laura', 'Ana']; // Declaro el array con los nombres
let nombreBuscado = 'Laura'; // Declaro la variable con el nombre a buscar
let nombreEncontrado = null; // Declaro la variable para almacenar el nombre encontrado

for (let i = 0; i < nombres.length; i++) { // Recorro el array con un for
    if (nombres[i] === nombreBuscado) { // Verifico si el nombre actual es igual al nombre buscado
        nombreEncontrado = nombres[i]; // Si es igual, asigno el nombre encontrado a la variable
        break; // Salgo del ciclo ya que encontré el nombre
    }
}

if (nombreEncontrado) { // Verifico si se encontró el nombre
    console.log("El nombre encontrado es: " + nombreEncontrado); // Muestro el nombre encontrado en consola
} else {
    console.log("El nombre no fue encontrado."); // Si no se encontró, muestro un mensaje indicando que no fue encontrado           
}