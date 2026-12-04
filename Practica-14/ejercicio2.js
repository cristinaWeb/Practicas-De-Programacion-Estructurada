let contacto =[
    {Nombre:'Bryan',Telefono:5764143,Correo:'Bryan@gmail.com'},
    {Nombre:'Ronaldo',Telefono:5764143,Correo:'Ronaldo@gmail.com'},
    {Nombre:'Flores',Telefono:5764143,Correo:'Flores@gmail.com'},
    {Nombre:'Stanley',Telefono:5764143,Correo:'Stanley@gmail.com'}
]

function MostrarContactos(arreglo){
    console.log(arreglo.map(arreglo =>({
            Nombre: arreglo.Nombre,
            Telefono: arreglo.Telefono

})))
    
}


// MostrarContactos(contacto)


function buscarPorNombre(arreglo,nombre){
    let existe = false;
    arreglo.forEach(arreglo => {
        if(arreglo.Nombre == nombre){
            console.log("Contacto encontrado:")
            console.table(arreglo)
            existe = true


        }
        
    });


    if(!existe){
        console.log("Contacto no encontado")
    }
}


buscarPorNombre(contacto,"Bryan")