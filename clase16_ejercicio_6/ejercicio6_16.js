//Ejercicio 6: Agrega un prefijo y un sufijo a cada palabra
//Supongamos que tienes una lista de palabras ['hola', 'mundo', 'javascript'].
//Queremos transformarlas para que cada palabra tenga un prefijo "¡" y un
//sufijo "!". Por ejemplo, la palabra "hola" se debería convertir en "¡hola!".

let palabras = ['hola', 'mundo', 'javascript']; // Declaro el array con las palabras
let palabrasTransformadas = []; // Declaro un nuevo array para las palabras transformadas               

for (let i = 0; i < palabras.length; i++) { // Recorro el array con un for
    let palabraConPrefijoYSufijo = "¡" + palabras[i] + "!"; // Agrego el prefijo y el sufijo a cada palabra
    palabrasTransformadas.push(palabraConPrefijoYSufijo); // Agrego la palabra transformada al nuevo array
}

console.log(palabrasTransformadas); // Muestro el nuevo array en consola        
