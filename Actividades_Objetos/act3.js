// creacion del objeto
const usuario1 = {
    nombre: "Carlos",
    edad: 30,
    email: "carlos@daw.es"
};

const usuario2 = usuario1;

usuario2.edad = 35;
console.log("Usuario 1 tras modificar referencia:", usuario1);
console.log("Usuario2:", usuario2);

const clonUsuario = Object.assign({}, usuario1);

clonUsuario.nombre = "Lucia";

// comprobacion de que el original no cambia
console.log("Original:", usuario1);
console.log("Clon:", clonUsuario);