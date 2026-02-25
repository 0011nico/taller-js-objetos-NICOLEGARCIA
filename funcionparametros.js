function crearMensaje(nombrePer, edadPer) {
  return `Hola ${nombrePer}, tienes ${edadPer} años.`;
}

let mensajePersonalizado = crearMensaje("Andrés", 19);

console.log(mensajePersonalizado);