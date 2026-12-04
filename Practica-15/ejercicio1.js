// Ejercicio 1: Suma de números hasta llegar a 0
// Enunciado:
// Cree un programa que simule la suma de números ingresados por un usuario.
//  El bucle debe seguir pidiendo números (puedes simularlo con un arreglo de números: [5, 10, 3, 0]) y sumándolos. 
//  Cuando el número ingresado sea 0, el bucle debe detenerse y mostrar la suma total.


// 1. Simulamos las entradas del usuario con un arreglo
let entradas = [5, 10, 3, 0];

// 2. Variables de control
let sumaTotal = 0;      // Acumulador para la suma
let i = 0;              // Índice para recorrer el arreglo
let numeroActual = entradas[i]; // Guardamos el primer número

// 3. Usamos un bucle while. 
// La condición es que el número actual sea diferente de 0.
while (numeroActual !== 0) {
    
    // Sumamos el número actual al acumulador
    sumaTotal += numeroActual;
    
    // Mostramos el número que se está sumando (opcional, para ver el proceso)
    console.log(`Sumando: ${numeroActual} (Suma parcial: ${sumaTotal})`);
    
    // Pasamos al siguiente número del arreglo
    i++;
    
    // Actualizamos el número actual para la siguiente evaluación del while
    numeroActual = entradas[i];
}

// 4. Al salir del bucle (porque encontramos el 0), mostramos el resultado final
console.log(`\nEl 0 detuvo el bucle.`);
console.log(`La suma total es: ${sumaTotal}`);