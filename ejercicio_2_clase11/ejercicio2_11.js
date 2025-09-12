// Ejercicio 2: Semáforo inteligente
// Consigna:
// Vamos a programar un semáforo. Escribe un programa que le pida al usuario
// ingresar un color del semáforo: rojo, amarillo o verde. Dependiendo del color
// ingresado, el programa debe imprimir un mensaje con la acción
// correspondiente:
// • Rojo: "Alto, no puedes avanzar."
// • Amarillo: "Precaución, prepárate para avanzar."
// • Verde: "Avanza con seguridad."
// Si el usuario ingresa un color inválido, el programa debe mostrar un
// mensaje: "Color no reconocido, ingresa rojo, amarillo o verde."
// Utiliza un switch para resolver este ejercicio.

let color = prompt("Ingrese un color del semáforo (rojo, amarillo o verde):"); // Declaro variable color con la funcion prompt()
color = color.toLowerCase(); // La variable color la converti en texto con "toLoweCase()" para que el switch lo reconozca como lo escribe el usuario. Por ejemplo: Rojo, ROJO, rojo, RoJo, etc.

switch (color) {
  case "rojo":
    console.log("Alto, no puedes avanzar."); // Resultado
    break;
  case "amarillo":
    console.log("Precaución, prepárate para avanzar."); // Resultado    
    break;
  case "verde":
    console.log("Avanza con seguridad."); // Resultado  
    break;
  default:
    console.log("Color no reconocido, ingresa rojo, amarillo o verde."); // Resultado   
    break;
}        