// Ejercicio 4: Juego de adivinanza
// Enunciado:
// Cree una variable con un número secreto (ej. 7). Usando un bucle while, simule los intentos de un
//  usuario (puedes tener un arreglo de intentos: [3, 9, 7]). 
// Muestre "Muy bajo" o "Muy alto" según el intento, y deténgase cuando adivine el número mostrando un mensaje de victoria.


// 1. Definimos el número secreto
let numeroSecreto = 7;

// 2. Simulamos los intentos del usuario
let intentos = [3, 9, 7];
let i = 0;

// 3. Inicializamos la variable del intento actual
let intentoActual = intentos[i];

// 4. Usamos while. Queremos que se repita MIENTRAS el intento NO sea el número secreto
while (intentoActual !== numeroSecreto) {
    
    // Comparamos si el intento es menor o mayor
    if (intentoActual < numeroSecreto) {
        console.log(`Intentaste con ${intentoActual}: Muy bajo.`);
    } else {
        console.log(`Intentaste con ${intentoActual}: Muy alto.`);
    }
    
    // Pasamos al siguiente intento
    i++;
    intentoActual = intentos[i];
}

// 5. Si salimos del while, es porque el intentoActual ES IGUAL al número secreto
console.log(`\n¡Felicidades! Adivinaste el número secreto: ${numeroSecreto} (Intentaste con: ${intentoActual})`);