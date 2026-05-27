function cuenta(saldo) {
    let saldodentro = saldo;
    return {
        verSaldo() {
            return saldodentro;
        }
    }
}

let cuenta = cuenta(1000);
console.log(cuenta.verSaldo());

