/*const numeroSecreto = Math.floor(Math.random()* 10 + 1)

const numeroJugador = parseInt(prompt("Adivina el Número Secreto"))

if (numeroJugador === numeroSecreto){
    console.log("!Felicidades Adivinaste el numero Secreto!")
} else if (numeroJugador > numeroSecreto){
    console.log("El numero que ingresaste es muy Alto")
} else if (numeroJugador < numeroSecreto){
    console.log("El numero que ingresaste es muy Bajo")
}*/

/*let expr = "Uva"

switch (expr){
    case "Papayas":
        console.log("El precio de las Papayas es $10 el Kilo"); break;
    case "Mangos":
        console.log("El precio de las Mangos es $15 el Kilo"); break;
    case "Banana":
        console.log("El precio de las Banana es $20 el Kilo"); break;
    case "Naranja":
        console.log("El precio de las Naranja es $25 el Kilo"); break;
    default :
        console.log(`No tenemos ${expr} en Stock`)
}

//bucle for

let list = ["eat", "sleep","code","repeat"]

for (let i=0;i<list.length;i++){
    console.log(list[i])
}*/

// bucle for of arrays numerables


/*let canasta = ["manzana","uva","naranja","papaya"]

for (fruta of canasta){
    console.log(fruta)
}

// bucle for i con objetos: propiedades y valor iterables*/ 

/*const listaDeCompras = {
    manzana: 5,
    pera: 3,
    naranja: 2,
    uva: 1,
}

for (fruta in listaDeCompras){
    console.log(fruta)
}


for (fruta in listaDeCompras){
    console.log(`${fruta} : ${listaDeCompras[fruta]}`)
}
*/
/*
let contador = 0

/*while(contador < 10){
    contador++
    console.log(contador)
}


do {
    contador++
    console.log(contador)
}while(contador<10)*/

const saludos = function(name){
    return `Hola, ${name}`
}

const newSaludos = (name) => {
    return `Hola, ${name}`
}

const newSaludosImplicito = (name) => {`Hola, ${name}`}
const newSaludosImplicitoConVariosParametros = (name, lastName) => {`Hola, Yo soy ${name} ${lastName}`}

// lexical Binding
// objeto , nombre , metodo nombre, mensaje
const fictionalCharacter = {
    name: "Tio Ben",
    mensajeConFuncionTradicional: function (mensaje){
        console.log(`${this.name} dice: ${mensaje}`)
    },
     mensajeConArrayFunction: (mensaje) => {
        console.log(`${this.name} dice: ${mensaje}`)
    }
}

fictionalCharacter.mensajeConFuncionTradicional("Un Gran Poder Conlleva Una Gran Responsabilidad")
fictionalCharacter.mensajeConArrayFunction("Cuidado con el Doctor Octopus")