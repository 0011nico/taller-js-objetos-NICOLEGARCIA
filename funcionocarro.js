let vehiculo = {
  marca: "Mazda",
  modelo: "CX5",
  propietario: {
    nombre: "lady",
    edad: 35
  }
};

function mostrarInfoCarro(carroRecibido) {
  console.log("Marca:", carroRecibido.marca);
  console.log("Propietario:", carroRecibido.propietario.nombre);
}

mostrarInfoCarro(vehiculo);