// Ejercicio 7: Calculadora simple
// Consigna:
// Crea un programa que le pida al usuario dos números y una operación
// matemática a realizar: suma, resta, multiplicación o división. Según la operación
// ingresada, el programa deberá calcular y mostrar el resultado. Si el usuario
// ingresa una operación inválida, el programa debe mostrar un mensaje de error.
// Usa switch para resolverlo.
let numero1 = prompt("Ingrese el primer número:"); // Declaro variable numero1 con la función prompt()              
let numero2 = prompt("Ingrese el segundo número:"); // Declaro variable numero2 con la función prompt()
let operacion = prompt("Ingrese la operación a realizar (suma, resta, multiplicación, división):"); // Declaro variable operacion con la función prompt()

numero1 = Number(numero1); // Convertimos numero1 a tipo Number
numero2 = Number(numero2); // Convertimos numero2 a tipo Number         

if (isNaN(numero1) || isNaN(numero2)) { // Con isNaN verifico que en el prompt se ingrese un numeropara ambas variables
  alert("Ingresa números válidos."); // En este ejercicio use alert() para que el mensaje se muestre en pantalla y no en la consola
}               
else {  let resultado;                 
    switch (operacion.toLowerCase()) { // La variable operación la converti en texto con el metodo "toLoweCase()" para que el switch lo reconozca como lo escribe el usuario. Por ejemplo: suma, Mutiplicación, DIVISIÓN, Resta, etc.      
        case "suma": // Con case se define cada operación
            resultado = numero1 + numero2;
            console.log("El resultado de la suma es: " + resultado); // Resultado
            break; // Con la sentencia break termino el switch
        case "resta":
            resultado = numero1 - numero2;
            console.log("El resultado de la resta es: " + resultado);
            break;
        case "multiplicación":
            resultado = numero1 * numero2;
            console.log("El resultado de la multiplicación es: " + resultado);
            break;
        case "división":
            if (numero2 === 0) {            
             console.log("Error: No se puede dividir por cero."); // Validamos que no se divida por cero
            } else {
                resultado = numero1 / numero2;
                console.log("El resultado de la división es: " + resultado);
            }
            break;
        default:
            console.log("Operación inválida. Por favor ingresa suma, resta, multiplicación o división.");
    }
}       