console.log("Bienvenido a mi aplicación por consola")

let nombre = prompt("¿Cuál es tu nombre?");
console.log(`Hola, ${nombre}`);

// LECCIÓN VARIABLES Y CONDICIONALES


//PEDIR NUMEROS AL USUARIO

let num1 = parseFloat(prompt("Ingrese el primer número"));
let num2 = parseFloat(prompt("Ingrese el segundo número"));

// OPERACIÓNES ARITMÉTICAS
console.log("\n--- OPERACIONES ARITMÉTICAS ---");

console.log("Suma: " + (num1 + num2));
console.log("Resta: " + (num1 - num2));
console.log("Multiplicación: " + (num1 * num2));

if (num2 !== 0) {
    console.log("División: " + (num1 / num2));
} else {
    console.log("Division: No se puede dividir por cero");
}

// Comparacion de numeros if/else

console.log("\n--- COMPARACIÓN ---")

if (num1 > num2) {
    console.log(num1 + " es mayor que " + num2);
} else if (num1 < num2) {
    console.log(num2 + " es mayor que " + num1);
} else {
    console.log("Los numeros son iguales");
}

// Elegir operación con switch

console.log("\n--- OPERACIÓN ELEGIDA ---");

let operacion = prompt("Elige operación:\n1-Suma\n2-Resta\n3-Multiplicación\n4-División");

switch (operacion) {
    case "1":
        console.log("\nResultado de Suma: " + (num1 + num2));
        break;
    case "2":
        console.log("\nResultado de Resta: " + (num1 - num2));
        break;
    case "3":
        console.log("\nResultado de Multiplicación: " + (num1 * num2));
        break;
    case "4":
        console.log("\nResultado Resultado de División: " + (num1 / num2));
        break;
    default:
        console.log("\nOperación no válida");
}

// Arrelgos y Ciclos

console.log("=== TRABAJANDO CON ARREGLOS ===");

// creación del arreglo
let numeros = [10, 25, 30, 5, 15, 40, 8, 22];
console.log("Array original: ", numeros);

// ciclo for
console.log("\nMétodo con ciclo for");

for (let i = 0; i < numeros.length; i++) {
    console.log(`Posición: ${i}: ${numeros[i]}`);
}

console.log("\nMétodo con ciclo while");
// ciclo while

let contador = 0;
while (contador < numeros.length) {
    console.log(`Elemento ${contador}: `, numeros[contador]);
    contador++;
}

// función para filtrar números mayor al límite

function filtrarMayores(arreglo, limite) {
    let resultado = [];
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] > limite) {
            resultado.push(arreglo[i]);
        }
    }
    return resultado;
}

// se utilizará la funcion de filtrado

let limite = parseFloat(prompt("Ingresa un número para filtrar (mostrar mayores):"));
let numerosFiltrados = filtrarMayores(numeros, limite);
console.log(`\n--- Números mayores a ${limite} ---`);
console.log(numerosFiltrados);

// calcular suma total con ciclo
let sumaTotal = 0;
for (let i = 0; i < numeros.length; i++) {
    sumaTotal += numeros[i];
}
console.log(`\nSuma total del array: ${sumaTotal}`);
console.log(`Promedio: ${sumaTotal / numeros.length}`);

// encontrar el número mayor
let mayor = numeros[0];
for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > mayor) {
        mayor = numeros[i];
    }
}

console.log(`Número mayor del arreglo: ${mayor}`);

// Funciones en JavaScript

console.log("\n--- Trabajando con Funciones ---")

// Funciones de operaciones matemáticas básicas

function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b !== 0){
        return a / b;
    }else {
        console.log("Error: No se puede dividir por cero");
    }
}

console.log("10 + 5 =", sumar(10, 5));
console.log("10 - 5 =", restar(10, 5));
console.log("10 * 5 =", dividir(10, 5));
console.log("10 / 5 =", multiplicar(10, 5));

// Funciones que usan otras funciones y uso de switch

function calculadora (num1, num2, operacion) {
    let resultado;

    switch(operacion) {
        case "sumar":
            resultado = sumar(num1, num2);
            break;
        case "restar":
            resultado = restar(num1, num2);
            break;
        case "multiplicar":
            resultado = multiplicar(num1, num2);
            break;
        case "dividir":
            resultado = dividir(num1, num2);
            break;
        default:
            resultado = "Operación no válida";
    }

    return resultado;
}

console.log("\n--- Usando calculadora ---");
console.log("Calculadora (8, 4, sumar):", calculadora(8, 4, "sumar"));
console.log("Calculadora (8, 4, multiplicar):", calculadora(8, 4, "multiplicar"));

// Objetos en JavaScript

console.log("\n--- Trabajando con Objetos ---")

// Crear un objeto con propiedaes
let usuario = {
    nombre: "Carlos",
    edad: "28",
    ciudad: "Santiago",
};

console.log("Objeto usuario:", usuario);
console.log("Nombre:", usuario.nombre);
console.log("Edad:", usuario.edad);

// Objeto con métodos (funciones dentro del objeto)

let calculadoraObj = {
    num1: 10,
    num2: 5,
    sumar: function() {
        return this.num1 + this.num2;
    },
    restar: function() {
        return this.num1 - this.num2;
    },
    descripcion: function() {
        return `Calculadora con números ${this.num1} y ${this.num2}`;
    }
};

console.log("\n--- Objeto con métodos");
console.log(calculadoraObj.descripcion());
console.log("Suma:", calculadoraObj.sumar());
console.log("Resta:", calculadoraObj.restar());

// Arreglo de objetos y recorrerlo con forEach()

let productos = [
    {nombre: "Laptop", precio: 50000},
    {nombre: "Mouse", precio: 15000},
    {nombre: "Teclado", precio: 35000}
];

console.log("\n--- Recorrido arreglo de objetos con forEach ---")
productos.forEach(function(producto){
    console.log(`${producto.nombre} - ${producto.precio}`);
});

// usar map() para crear un nuevo arreglo
let preciosConIva = productos.map(function(producto){
    return producto.precio * 1.19;
});

console.log("\n--- Precios con iva (19%) ---")
console.log(preciosConIva);