let carroPropietario = {
  marca: "Ford",
  modelo: "Escape",
  propietario: {
    nombre: "Diego",
    edad: 45
  }
};

const {
  propietario: { nombre, edad }
} = carroPropietario;

console.log(nombre, edad);