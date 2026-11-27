// variables de control para comprobar si existe
let existeNombre = false;
let existeApellido = false;

// comprobacion con bucle foreach
Object.keys(persona).forEach(clave => {
    if (clave === "nombre") {
        existeNombre = true;
    } else if (clave === "apellido") {
        existeApellido = true;
    }
});

console.log(`existe nombre: ${existeNombre}`);
console.log(`existe apellido: ${existeApellido}`);

// recorrido de las propiedades imprimiendo en colosa la clave y el valor
Object.entries(persona).forEach(([clave, valor]) => {
    console.log(`clave ${clave} y valor ${valor}`);
});