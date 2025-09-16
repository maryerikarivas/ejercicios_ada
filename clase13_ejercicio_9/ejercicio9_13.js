//Ejercicio 9: Contar hasta un número
//Crea una función declarada llamada contarHasta que reciba un número y
//use un bucle para imprimir todos los números desde 1 hasta ese número.

function contarHasta(numero) { // Declaro la función contarHasta con un parámetro numero
    for (let i = 1; i <= numero; i++) { // Use un bucle for para contar desde 1 hasta el número recibido
        console.log(i); // Imprimo cada número en la consola
    }
}

let numeroUsuario = prompt("Ingrese un número positivo:"); // Solicito al usuario que ingrese un número positivo
numeroUsuario = Number(numeroUsuario); // Convierto la entrada a un número      
if (isNaN(numeroUsuario) || numeroUsuario <= 0 || !Number.isInteger(numeroUsuario)) { // Verifico que el número sea válido, positivo y entero   
    alert("Por favor, ingrese un número positivo válido."); // Si no es válido, muestro un mensaje de error en pantalla
} else {
    contarHasta(numeroUsuario); // Si es válido, llamo a la función contarHasta con el número ingresado por el usuario
}