// funcion constructora
function Car(name, model, year) {
    this.name = name;
    this.model = model;
    this.year = year;
}

// ejemplo
const coche1 = new Car("Seat", "Ibiza", 2022);
console.log(coche1);
