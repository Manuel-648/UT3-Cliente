// creacion del objeto persona

const persona = {
    nombre: "Ana",
    edad: 28,
    trabajo: "Ingeniera"
};

// se muestra el nombre y la edad
console.log(persona.nombre);
console.log(persona.edad);

// añadimos el pais y borramos el trabajo
persona.pais = "España";
delete persona.trabajo;

// se muestra la informacion de la persona
console.log(persona);

// se muestra la edad utilizando corchetes
console.log(persona["edad"]);