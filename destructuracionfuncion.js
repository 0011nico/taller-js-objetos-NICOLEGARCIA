let carroNuevo = {
  marca: "Nissan",
  propietario: {
    nombre: "Jorge",
    edad: 33
  }
};

function datosPropietario({ propietario: { nombre, edad } }) {
  return `${nombre} tiene ${edad} años`;
}

console.log(datosPropietario(carroNuevo));