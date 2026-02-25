let personaBase = {
  nombre: "Miguel",
  edad: 31,
  profesion: "Profesor"
};
let personaCopia = {
  ...personaBase,
  profesion: "Programador"
};

console.log(personaBase);
console.log(personaCopia);