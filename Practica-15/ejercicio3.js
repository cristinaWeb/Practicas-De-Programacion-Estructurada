// Ejercicio 3: Menú de Cajero Automático
// Enunciado:
// Cree un menú usando do...while que muestre las opciones: 1. Consultar saldo, 2. Retirar, 3. Salir. 
// El menú debe repetirse hasta que el usuario elija la opción 3. Para probarlo,
//  simula las opciones con un contador que cambie el valor de la variable opcion.


// 1. Simulamos las opciones que el usuario va eligiendo
let opcionesSimuladas = [1, 2, 1, 3]; 
let i = 0;
let opcion;

// 2. Variables del cajero
let saldo = 500;

// 3. Usamos do...while porque el menú DEBE mostrarse al menos una vez
do {
    // Mostramos el menú en consola
    console.log("\n--- CAJERO AUTOMÁTICO ---");
    console.log("1. Consultar saldo");
    console.log("2. Retirar dinero");
    console.log("3. Salir");
    
    // Obtenemos la opción simulada
    opcion = opcionesSimuladas[i];
    console.log(`Opción elegida: ${opcion}`);
    
    // Evaluamos la opción con un switch
    switch (opcion) {
        case 1:
            console.log(`Su saldo actual es: $${saldo}`);
            break;
        case 2:
            // Simulamos un retiro de $100
            let retiro = 100;
            if (saldo >= retiro) {
                saldo -= retiro;
                console.log(`Retiró $${retiro}. Su nuevo saldo es: $${saldo}`);
            } else {
                console.log("Fondos insuficientes.");
            }
            break;
        case 3:
            console.log("Saliendo del sistema...");
            break;
        default:
            console.log("Opción no válida.");
    }
    
    // Avanzamos al siguiente índice
    i++;
    
} while (opcion !== 3); // El bucle se repite MIENTRAS la opción NO sea 3