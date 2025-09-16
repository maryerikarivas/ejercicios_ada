//Ejercicio 8: Extraer una parte de una frase
//Tienes la frase "Los gatos son geniales". Extrae y muestra solo la parte
//"gatos" utilizando el método adecuado.

let frase = "Los gatos son geniales"; // Declaro la variable frase con la frase inicial
let parteExtraida = frase.slice(4, 9); // Con la funcion slice() extraigo la parte "gatos" de la frase
console.log("Parte extraída:", parteExtraida); // Muestro la parte extraída en consola