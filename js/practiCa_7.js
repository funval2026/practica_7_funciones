
// EJERCICIO - 1 - Función para calcular el área
function calcularAreaTriangulo(base, altura) {
    return (base * altura) / 2;
}

// Bucle para pedir datos 3 veces
for (let i = 1; i <= 3; i++) {

    let base = parseFloat(prompt("Ingrese la base del triángulo " + i + ":"));
    let altura = parseFloat(prompt("Ingrese la altura del triángulo " + i + ":"));

    // Condicional para validar que sean mayores que 0
    if (base > 0 && altura > 0) {

        let area = calcularAreaTriangulo(base, altura);
        console.log("El área del triángulo " + i + " es: " + area);

    } else {
        console.log("Error: la base y la altura deben ser mayores que 0");
    }
}

// EJERCICIO - 2 -

// Función para convertir Celsius a Fahrenheit
function convertirAFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

// Bucle para pedir 5 temperaturas
for (let i = 1; i <= 5; i++) {

    let input = prompt("Ingrese la temperatura en Celsius #" + i + ":");
    let temperatura = parseFloat(input);

    // Condicional para verificar que sea un número válido
    if (!isNaN(temperatura)) {

        let resultado = convertirAFahrenheit(temperatura);
        console.log("La temperatura en Fahrenheit es: " + resultado);

    } else {
        console.log("Error: Debe ingresar un número válido.");
    }
}

//EJERCICIO - 3 -Función para contar vocales
function contarVocales(texto) {

    let contador = 0;
    texto = texto.toLowerCase(); // Convertimos todo a minúsculas

    for (let i = 0; i < texto.length; i++) {

        let letra = texto[i];

        if (
            letra === "a" ||
            letra === "e" ||
            letra === "i" ||
            letra === "o" ||
            letra === "u"
        ) 
        
        {  contador++;  }
    }

    return contador;
}


// Pedir 3 textos
for (let j = 1; j <= 3; j++) {

    let textoUsuario = prompt("Ingrese el texto #" + j + ":");

    let cantidadVocales = contarVocales(textoUsuario);

    console.log("El texto #" + j + " tiene " + cantidadVocales + " vocales.");
}

// Función para clasificar números
function clasificarParesImpares(inicio, fin) {

    for (let i = inicio; i <= fin; i++) {

        if (i % 2 === 0) {
            console.log(i + " es PAR");
        } else {
            console.log(i + " es IMPAR");
        }
    }
}


// EJERCICIO - 4 - Pedimos datos al usuario
let inicio = parseInt(prompt("Ingrese el número inicial:"));
let fin = parseInt(prompt("Ingrese el número final:"));

// Validación básica
if (!isNaN(inicio) && !isNaN(fin)) {

    if (inicio <= fin) {
        clasificarParesImpares(inicio, fin);
    } else {
        console.log("Error: El número inicial debe ser menor o igual al final.");
    }
}

