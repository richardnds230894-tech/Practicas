class Animal {
    constructor (nombre, tipo){
        this.nombre = nombre
        this.tipo = tipo
    }
    emitirSonido(){
        console.log(`El ${this.nombre} emite un sonido`)
    }
}
class Perro extends Animal{
    constructor(nombre, tipo, raza){
        super(nombre, tipo)
        this.raza = raza
    }
    emitirSonido(){
        console.log(`El ${this.tipo} Ladra Inteligentemente, Porque es ${this.raza} y se llama ${this.nombre}`)
    }
}
class Gato extends Animal{
    constructor(nombre, tipo, raza){
        super(nombre, tipo)
        this.raza = raza
    }
    emitirSonido(){
        console.log(`El ${this.tipo} Maúlla Inteligentemente, Cuando tiene Hambre, es ${this.raza} y se llama ${this.nombre}`)
    }
}

const animal1 = new Perro ("Lucy" , "Perro" , "Pastor Alemán")
const animal2 = new Gato ("Chester" , "Gato" , "Felino")
console.log(animal1)
console.log(animal2)
animal1.emitirSonido()
animal2.emitirSonido()
