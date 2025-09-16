//Ejercicio 3: Mensaje global y local
//Declara una variable global llamada saludoGlobal con el valor "Hola desde el scope global". 
// Luego, crea una función llamada mostrarMensaje que declare una variable local llamada saludoLocal con el valor "Hola desde el
//scope local" y que imprima ambos mensajes.    

let saludoGlobal = "Hola desde el scope global"; // Declaro la variable global saludoGlobal

const mostrarMensaje = function() { // Declaro la función expresada mostrarMensaje
    let saludoLocal = "Hola desde el scope local"; // Declaro la variable local saludoLocal
    console.log(saludoGlobal);
    console.log(saludoLocal);}  // Imprimo ambos mensajes en consola

mostrarMensaje(); // Llamo a la función para que se ejecute 