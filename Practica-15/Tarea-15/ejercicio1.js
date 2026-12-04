//Tarea 1

// 1. Definimos la contraseña correcta
let contrasenaCorrecta = "admin123";

// 2. Simulamos los intentos del usuario
let intentos = ["12345", "admin12", "admin123"];
let i = 0;

// 3. Variables de control
let acceso = false;
let contrasenaActual = intentos[i];

// 4. Usamos while. Se repite mientras no acierte
// y no haya llegado a los 3 intentos
while (i < 3 && acceso === false) {

    // Comparamos la contraseña ingresada
    if (contrasenaActual === contrasenaCorrecta) {
        console.log("Acceso concedido");
        acceso = true;
    } else {
        console.log("Contraseña incorrecta");

        // Pasamos al siguiente intento
        i++;

        // Actualizamos la contraseña
        contrasenaActual = intentos[i];
    }
}

// 5. Si no logró ingresar, bloqueamos la cuenta
if (acceso === false) {
    console.log("Cuenta bloqueada");
}
