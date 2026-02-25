let personaLaboral = {
  nombre: "Adriana",
  edad: 28,
  profesion: "ingeniera"
};

function mostrarDatos(personaRecibida) {
  console.log("Nombre:", personaRecibida.nombre);
  console.log("Profesión:", personaRecibida.profesion);
}

mostrarDatos(personaLaboral);