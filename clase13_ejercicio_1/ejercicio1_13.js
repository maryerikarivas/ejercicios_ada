// Ejercicio 1: Área de un triángulo (función declarada) (Ejercicio entrevista)
//Crea una función declarada llamada calcularAreaTriangulo que reciba dos
//parámetros: la base y la altura de un triángulo. La función debe devolver el
//área del triángulo.
//Pista: Usa la fórmula: Area = base x altura / 2

function calcularAreaTriangulo(base, altura) { // Declaro la función con dos parámetros: base y altura
    let area = (base * altura) / 2; // Calculo el área usando la fórmula: Area = base x altura / 2
    return area; // Devuelvo el área calculada
}

let base = 5; // Defino una base de ejemplo
let altura = 10; // Defino una altura de ejemplo
let areaDelTriangulo = calcularAreaTriangulo(base, altura); // Llamo a la función con los valores de base y altura
console.log("El área del triángulo con base " + base + " y altura " + altura + " es: " + areaDelTriangulo); // Muestro el resultado en consola