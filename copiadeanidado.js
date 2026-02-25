let usuarioSistema = {
  nombre: "Andrea",
  direccion: {
    ciudad: "Cali",
    pais: "Colombia"
  }
};
let usuarioCopia = {
  ...usuarioSistema,
  direccion: {
    ...usuarioSistema.direccion,
    ciudad: "Bogotá"
  }
};

console.log(usuarioSistema);
console.log(usuarioCopia);