//Ejercicio 4: Número par o impar
//Crea una función declarada llamada esPar que reciba un número y devuelva
//"Es par" si el número es par o "Es impar" si el número es impar. Usa una variable local para guardar el resultado.

function esPar(numero) { // Declaro la función esPar con un parámetro numero
    if (numero % 2 === 0) { // Si el resto de la division del numero por 2 es 0, entonces es par
        let resultado = "Es par"; // Declaro la variable local resultado y le asigno el valor "Es par"
        return resultado; // Devuelvo el resultado
    } else {
        let resultado = "Es impar"; // Declaro la variable local resultado y le asigno el valor "Es impar"
        return resultado; // Devuelvo el resultado
    }
}

let numero = 7;
let resultado = esPar(numero); // Llamo a la función esPar con el número 7 y guardo el resultado en la variable resultado
console.log("El número " + numero + " " + resultado); // Muestro el resultado en consola

numero = 10;
resultado = esPar(numero); // Llamo a la función esPar con el número 10 y guardo el resultado en la variable resultado
console.log("El número " + numero + " " + resultado); // Muestro el resultado en consola

numero = 0;
resultado = esPar(numero); // Llamo a la función esPar con el número 0 y guardo el resultado en la variable resultado
console.log("El número " + numero + " " + resultado); // Muestro el resultado en consola

numero = -3;
resultado = esPar(numero); // Llamo a la función esPar con el número -3 y guardo el resultado en la variable resultado
console.log("El número " + numero + " " + resultado); // Muestro el resultado en consola    

numero = -8;
resultado = esPar(numero); // Llamo a la función esPar con el número -8 y guardo el resultado en la variable resultado
console.log("El número " + numero + " " + resultado); // Muestro el resultado en consola   


