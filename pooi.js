// Banco: punto de partida para las prácticas de POO.
// Ejecuta desde la terminal situada en esta carpeta: node practica-banco.js
// Guarda y vuelve a ejecutar el archivo después de cada cambio.
const cuenta = {
  titular: "Ana",
  numero: "001",
  saldo: 100000,

  describir(){
    return `Titular: ${this.titular}
    Saldo: $${this.saldo}`;
    
  },

  depositar(amount) {

    if(amount <= 0){
      return `Error: El monto a depositar debe ser mayor que cero.`;
    }
    const nuevoSaldo = this.saldo + amount;
    this.saldo = nuevoSaldo;
    return `${this.saldo}:
    $Deposito de ${amount}`;
  },

  retirar(amount) {
    
    if(amount <= 0){
      return `Error: El monto a retirar debe ser mayor que cero.`;
    }
    if(amount > this.saldo){
      return `Error: Fondos insuficientes.`;
    }
    const nuevoSaldo = this.saldo - amount;
    this.saldo = nuevoSaldo;
    return `${this.saldo}:
    $Retiro de ${amount}`;
  }
};



// console.log(cuenta.describir())
console.log(cuenta.depositar(-50000))
console.log(cuenta.retirar(4500))
console.log(cuenta.describir(cuenta))



// console.log(cuenta.titular);
// console.log(cuenta.saldo);
// console.log(cuenta.saldoa);

// const cuentaa = {...cuenta,saldo:120000, correo:"asd@dsa.com"}
// console.log(cuentaa.saldo);


// class CuentaBancaria {
//   constructor(titular,saldo, id,activa =true){
//     this.titular=titular;
//     this.saldo=saldo;
//     this.id=id;
//     this.activa=activa;
//   }
  
// }

// const cuentas = [];

function idExiste (item,nuevoID) {
  return item.some((item)=>item.id===nuevoID)
}
// Function Crear Cuenta
function crearCuenta(titular, saldo, id, activa = true) {
  if (idExiste(cuentas, id)) {
    console.log(`Error: El ID "${id}" ya está registrado.`);
    return null;
  }
  const nuevaCuenta = new CuentaBancaria(titular, saldo, id, activa);
  cuentas.push(nuevaCuenta);
  return nuevaCuenta;
}



// const ana = crearCuenta ("Ana",100000,"01");
// const messi = crearCuenta ("Messi",4500000,"02");
// const luis = crearCuenta ("Vegeta",50000,"03");

// console.log(cuentas)
// // const luiss = new CuentaBancaria(...luis, )
// // console.log(ana,messi,vegeta)
// // console(idExiste())




// // Continúa con los ejercicios de la presentación.
