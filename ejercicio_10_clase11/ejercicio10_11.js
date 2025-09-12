// Ejercicio 10: Adivina el número
// Consigna:
// Crea un programa donde la computadora seleccione un número al azar entre 1 
// y 10. Luego, pide al usuario que adivine el número hasta 3 intentos. Si el usuario
// acierta en cualquiera de los intentos, muestra un mensaje de felicitación y detén
// los intentos restantes. Si no acierta después de los 3 intentos, muestra el
// número secreto. Usa un for para resolver este ejercicio.

let numeroSecreto = Math.floor(Math.random() * 10) + 1; // Genero un numero aleatorio entre 1 y 10
let intentos = 3; // Defino la cantidad de intentos permitidos

for (let i = 1; i <= intentos; i++) { // Ciclo for para los intentos
    let intentoUsuario = prompt("Adivina el número secreto entre 1 y 10. Intento " + i + " de " + intentos + ":"); // Solicito al usuario que ingrese un número
    intentoUsuario = Number(intentoUsuario);
    
    if (isNaN(intentoUsuario) || intentoUsuario < 1 || intentoUsuario > 10) { // Verifico que el input sea un numero entre 1 y 10
        alert("Por favor, ingresa un número válido entre 1 y 10.");
        i--;
        continue; // Si el input no es valido, no cuento este intento   
    } else if (intentoUsuario === numeroSecreto) { // Verifico si el usuario adivino el numero      
        console.log("¡Felicidades! Has adivinado el número secreto: " + numeroSecreto);
        break; // Uso break para salir del ciclo, en caso de que el usuario adivine el numero
    } else {
        console.log("Número incorrecto. Inténtalo de nuevo.");
        
        if (i === intentos) { // Si es el ultimo intento y no adivino, muestro el numero secreto
            console.log("Lo siento, has agotado tus intentos. El número secreto era: " + numeroSecreto);
        }
    }
}       