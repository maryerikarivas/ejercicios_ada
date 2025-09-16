//Ejercicio 7: Verificar si una lista contiene un elemento
//Tienes una lista de comidas ["Pizza", "Hamburguesa", "Tacos"]. Verifica si
//"Sushi" está en la lista y muestra un mensaje que confirme si está o no.

let comidas = ["Pizza", "Hamburguesa", "Tacos"]; // Declaro el array comidas con las comidas iniciales
let contieneSushi = comidas.includes("Sushi"); // Con el método includes() verifico si "Sushi" está en el array 
if (contieneSushi) {
    console.log("La lista contiene 'Sushi'."); // Muestro mensaje en consola si "Sushi" está en la lista
}
else {      
    console.log("La lista no contiene 'Sushi'."); // Muestro mensaje en consola si "Sushi" no está en la lista

}