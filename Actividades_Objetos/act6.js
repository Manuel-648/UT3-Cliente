const cuentaBancaria = {
    saldo: 1000,
    toString() {
        return `Saldo: ${this.saldo} EUR`;
    }
};

// llamada al metodo toString
console.log(String(cuentaBancaria));
console.log(`Saldo: ${cuentaBancaria}`);