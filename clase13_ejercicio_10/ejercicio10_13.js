//Ejercicio 10: Factorial de un número (Ejercicio entrevista)
//Crea una función expresada llamada calcularFactorial que reciba un número y devuelva su factorial.
//Fórmula del factorial: n! = n × (n - 1)x... × 1

const calcularFactorial = function(n) { // Declaro la función expresada calcularFactorial con un parámetro n
    if (n < 0 || !Number.isInteger(n)) { // Verifico que n sea un número entero no negativo
        return "El factorial no está definido para números negativos o no enteros."; // Devuelvo un mensaje de error si n es negativo o no entero
    }
    let factorial = 1; // Inicializo la variable factorial en 1
    for (let i = 1; i <= n; i++) { // Uso un bucle for para calcular el factorial desde 1 hasta n
        factorial *= i; // Multiplico el valor actual de factorial por i en cada iteración
    }
    return factorial; // Devuelvo el valor del factorial calculado
}

let numeroFactorial = prompt("Ingrese un número entero no negativo para calcular su factorial:"); // Solicito al usuario que ingrese un número entero no negativo
numeroFactorial = Number(numeroFactorial); // Convierto la entrada a un número      
if (isNaN(numeroFactorial)) { // Verifico que el número sea válido    
    alert("Por favor, ingrese un número válido."); // Si no es válido, muestro un mensaje de error en pantalla
}       

console.log("El factorial de " + numeroFactorial + " es: " + calcularFactorial(numeroFactorial)); // Muestro el resultado del factorial en la consola   