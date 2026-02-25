function mostrarLibro({
  titulo,
  autor: { nombre },
  editorial: { nombreEditorial }
}) {
  console.log(
    `El libro "${titulo}" fue escrito por ${nombre} y publicado por ${nombreEditorial}.`
  );
}

let libro = {
  titulo: "JavaScript Básico",
  autor: {
    nombre: "Carlos Ruiz"
  },
  editorial: {
    nombreEditorial: "TechBooks"
  }
};

mostrarLibro(libro);
