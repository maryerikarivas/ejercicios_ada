//Ejercicio 7: Filtra nombres que empiecen con la letra 'A'
//Dada una lista de nombres ['Ana', 'Luis', 'Andrea', 'María'], queremos
//quedarnos solo con los nombres que comiencen con la letra 'A'. Por
//ejemplo, el nombre 'Luis' no debería estar en el resultado porque empieza
//con 'L'.

let nombres = ['Ana', 'Luis', 'Andrea', 'María']; // Declaro el array con los nombres
let nombresConA = []; // Declaro un nuevo array para los nombres que empiezan con A     
for (let i = 0; i < nombres.length; i++) { // Recorro el array con un for
    if (nombres[i][0] === 'A') { // Verifico si la primera letra del nombre es A
        nombresConA.push(nombres[i]); // Si es A, agrego el nombre al nuevo array
    }
}
console.log(nombresConA); // Muestro el nuevo array en consola