//Ejercicio 7: Mensaje según la hora
//Declara una variable global llamada horaActual (puedes asignarle un valor
//fijo). Crea una función declarada llamada mostrarSaludo que imprima
//"Buenos días" si la hora es menor a 12, "Buenas tardes" si es menor a 18, o
//"Buenas noches" en cualquier otro caso.

let horaActual = 14; // Declaro la variable global horaActual con un valor fijo

function mostrarSaludo() { // Declaro la función mostrarSaludo      
    if (horaActual < 12) { // Si la hora actual es menor a 12
        console.log("Buenos días"); // Imprimo "Buenos días"
    } else if (horaActual < 18) { // Si la hora actual es menor a 18
        console.log("Buenas tardes"); // Imprimo "Buenas tardes"
    } else { // En cualquier otro caso
        console.log("Buenas noches"); // Imprimo "Buenas noches"
    }
}

mostrarSaludo(); // Llamo a la función para que se ejecute  