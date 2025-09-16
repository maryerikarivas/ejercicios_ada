//Ejercicio 2: Eliminar al último invitado
//Tienes una lista de invitados a una fiesta ["Ana", "Juan", "Carlos", "Sofía"]. El
//último invitado no puede asistir. Elimina al último invitado y muestra quién
//fue eliminado y el estado actualizado de la lista.

let invitados = ["Ana", "Juan", "Carlos", "Sofía"]; // Declaro el array invitados con los invitados iniciales
let invitadoEliminado = invitados.pop(); // Con el método pop() elimino al último invitado y lo guardo en la variable invitadoEliminado
console.log("Invitado eliminado:", invitadoEliminado); // Muestro el invitado eliminado en consola
console.log("Lista actualizada de invitados:", invitados); // Muestro el array actualizado en consola   
