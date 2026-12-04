// Ejercicio 2: Validación de edad
// Enunciado:
// Cree un programa que solicite la edad de una persona. Si la edad ingresada es menor a 18 o mayor a 100, 
// debe mostrar un mensaje de error y volver a "pedir" la edad.
//  Utilice un bucle while. (Simula la entrada con una variable que cambie de valor en cada iteración).



// 1. Simulamos las entradas del usuario con un arreglo
// (15 y 105 son inválidas, 25 es válida)
let entradas = [15, 105, 25]; 
let i = 0;

// 2. Inicializamos la edad con la primera entrada
let edad = entradas[i];

// 3. Usamos un while. La condición es que la edad sea INVÁLIDA
// (menor a 18 o mayor a 100)
while (edad < 18 || edad > 100) {
    
    // Mostramos el mensaje de error correspondiente
    console.log(`Error: La edad ${edad} no es válida. Debe estar entre 18 y 100.`);
    
    // Pasamos a la siguiente entrada simulada
    i++;
    edad = entradas[i];
    
    // Mostramos que estamos "volviendo a pedir" el dato
    console.log(`Volviendo a pedir la edad...`);
}

// 4. Cuando la condición del while sea falsa (edad entre 18 y 100), salimos
console.log(`\nEdad válida ingresada: ${edad}`);
console.log("Registro completado.");