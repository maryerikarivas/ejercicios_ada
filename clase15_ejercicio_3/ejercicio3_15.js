//Ejercicio 3: Agregar y eliminar a la fila de mascotas
//Tienes una fila de mascotas en una clínica veterinaria ["Perro", "Gato",
//"Conejo"]. Llega un "Hámster" que debe ser atendido primero. Agrega el
//"Hámster" al inicio de la lista. Luego, atiende a la primera mascota de la fila y
//muéstrala. Finalmente, muestra la lista actualizada.

let mascotas = ["Perro", "Gato", "Conejo"]; // Declaro el array mascotas con las mascotas iniciales     
mascotas.unshift("Hámster"); // Con el método unshift() agrego "Hámster" al inicio del array
console.log("Mascota atendida:", mascotas.shift()); // Con el método shift() elimino y muestro la primera mascota de la fila
console.log("Lista actualizada de mascotas:", mascotas); // Muestro el array actualizado en consola   