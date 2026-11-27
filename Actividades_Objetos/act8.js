// clase cajafuerte con propiedad privada
class CajaFuerte {
    #codigo;
    constructor(propietario, codigoInicial) {
        this.propietario = propietario;
        this.#codigo = codigoInicial;
    }

    // metodo publico para ver el codigo
    verCodigo() {
        return this.#codigo;
    }

    // metodo publico para modificar el codigo validando 4 digitos
    cambiarCodigo(nuevoCodigo) {
        if (String(nuevoCodigo).length === 4) {
            this.#codigo = nuevoCodigo;
            console.log("Codigo actualizado correctamente");
        }
        else {
            console.log("Error: El codigo debe tener 4 digitos");
        }
    }
}

// creacion de la instancia miCaja
const miCaja = new CajaFuerte("Ana", 1234);

// cambio de codigo valido
miCaja.cambiarCodigo(5678);
console.log("Nuevo código:", miCaja.verCodigo());