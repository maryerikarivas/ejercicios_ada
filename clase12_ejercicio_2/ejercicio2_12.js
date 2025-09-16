// Ejercicio 2: Do While
//Escribe un programa que solicite al usuario ingresar una contraseña. Si la
//contraseña es incorrecta, debe volver a pedirla hasta que el usuario ingrese
//la correcta. La contraseña correcta es "1234".    

let contraseñaCorrecta = "1234"; // Defino una contraseña correcta
let contraseñaIngresada; // Declaro variable para la contraseña ingresada

do {
    contraseñaIngresada = prompt("Ingrese la contraseña:"); // Solicito al usuario ingresar la contraseña
} while (contraseñaIngresada !== contraseñaCorrecta); // Si la contraseña ingresada es diferente de la contraseñaCorrecta, vuelvo a pedirla
//. !== significa "diferente de"
console.log("¡Contraseña correcta!"); // Si la contraseña es correcta, muestro el mensaje en consola 

// El do while se usa cuando quiero que el bloque de código se ejecute al menos una vez, y luego se repita mientras la condición sea verdadera.     
