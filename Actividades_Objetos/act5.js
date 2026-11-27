// creacion del simbolo
const id = Symbol("id");

// creaacion del objeto
const empleado = {
    nombre: "Elena",
    puesto: "Desarrolladora",
    [id]: 101
};

// recorrido con for
for (let clave in empleado) {
    console.log(`${clave}: ${empleado[clave]}`);
}

// acceso directo mediante el simbolo para comprobar que existe
console.log("valor del simbolo:", empleado[id]);