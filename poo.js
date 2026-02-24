/*
objetos y metodos
const persona = {
    nombre: "Richard",
    apellido: "Dueñas",
    edad : 31,
    direccion: {
        calle: "24 de Mayo",
        ciudad : "Manta"
    },
    saludar(){
        console.log(`Hola, Mi Nombre es ${persona.nombre} ${persona.apellido} ,tengo ${persona.edad} años y Vivo en ${persona.direccion.ciudad}`)
    }
    
}
persona.telefono = "555-555-5555"
console.log(persona)
persona.saludar()
*/

/* funcion <constructora*/

function Persona(nombre, apellido, edad) {
    this.nombre = nombre
    this.apellido = apellido
    this.edad = edad
}

const persona1 = new Persona ("Richard", "Dueñas", 31)

const persona2 = new Persona ("Tatiana", "Alcivar", 27)

const persona3 = new Persona ("Rafael", "Alcivar", 52)

console.log(persona1)
console.log(persona2)
console.log(persona3)