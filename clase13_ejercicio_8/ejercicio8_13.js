//Ejercicio 8: Convertir grados Celsius a Fahrenheit (Ejercicio entrevista)
//Crea una función expresada llamada convertirCelsiusAFahrenheit que reciba
//una temperatura en grados Celsius y devuelva la temperatura en Fahrenheit.
//Fórmula: Fahrenheit = (Celsius * 9/5) + 32

const convertirCelsiusAFahrenheit = function(celsius) { // Declaro la función expresada convertirCelsiusAFahrenheit con un parámetro celsius
    return (celsius * 9/5) + 32; // Devuelvo la temperatura en Fahrenheit usando la fórmula
}

let celsius1 = 25; // Defino una primera temperatura en grados Celsius de ejemplo
let fahrenheit1 = convertirCelsiusAFahrenheit(celsius1); // Llamo a la función con la primera temperatura en Celsius
console.log(celsius1 + "°C son " + fahrenheit1 + "°F"); // Muestro el resultado en consola

let celsius2 = 0; // Defino una segunda temperatura en 0 grados Celsius de ejemplo
let fahrenheit2 = convertirCelsiusAFahrenheit(celsius2); // Llamo a la función con la segunda temperatura en Celsius
console.log(celsius2 + "°C son " + fahrenheit2 + "°F"); // Muestro el resultado en consola  

let celsius3 = -10; // Defino una tercera temperatura con menos grados por debajo de 0 Celsius
let fahrenheit3 = convertirCelsiusAFahrenheit(celsius3);
console.log(celsius3 + "°C son " + fahrenheit3 + "°F"); // Muestro el resultado en consola    
