// clase base
class Vehicle {
    contructor(nombre) {
        this.name = nombre;
    }
    move() {
        console.log(`${this.name}se está moviendo.`);
    }
}

// clase hija 
class Car extends Vehicle {
    constructor(name, model) {
        super(name);
        this.model = model;
    }

    move() {
        console.log(`${this.name} (modelo: ${this.model}) is rolling out!`);
    }

    // metodo adicional (info)
    info() {
        console.log(`Marca: ${this.name}, Modelo: ${this.model}`);
    }
}

// creaicon de la instancia y llamada a sus metodos
const myCar = new Car("Toyota", "BZ4X");
myCar.move();
myCar.info();