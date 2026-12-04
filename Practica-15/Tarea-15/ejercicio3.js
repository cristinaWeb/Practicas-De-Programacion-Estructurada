
// Tarea 3

// 1. Definimos el número
let numero = 12345;

// 2. Variables de control
let sumaTotal = 0;
let ultimoDigito;

// 3. Usamos while. Se repite mientras el número sea mayor que 0
while (numero > 0) {

    // Obtenemos el último dígito
    ultimoDigito = numero % 10;

    // Sumamos el dígito al acumulador
    sumaTotal += ultimoDigito;

    // Mostramos el proceso de la suma
    console.log("Sumando: " + ultimoDigito +
        " (Suma parcial: " + sumaTotal + ")");

    // Eliminamos el último dígito
    numero = Math.floor(numero / 10);
}

// 4. Mostramos el resultado final
console.log("\nLa suma total de los dígitos es: " + sumaTotal);
