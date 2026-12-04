
const inventario = [
    { nombre: "Teclado", precio: 80, stock: 10 },
    { nombre: "Mouse", precio: 50, stock: 20 },
    { nombre: "Monitor", precio: 200, stock: 5 }
];

const venderProducto = (inventario, nombre, cantidad) => {
    let mensaje = "Producto no encontrado";

    inventario.forEach(producto => {
        if (producto.nombre === nombre) {
            if (producto.stock >= cantidad) {
                producto.stock -= cantidad;
                mensaje = "Venta exitosa";
            } else {
                mensaje = "Stock insuficiente";
            }
        }
    });

    return mensaje;
}

const aumento = (inventario, porcentaje) => {
    inventario.forEach(producto => {
        producto.precio += producto.precio * (porcentaje / 100);
    });
}

console.log(venderProducto(inventario, "Teclado", 3));
console.log(venderProducto(inventario, "Monitor", 10));

aumento(inventario, 10);

console.log("Inventario actualizado:");
console.table(inventario);


