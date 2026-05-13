console.log("Hello word")
console.log("Olá mundo")
// comentario 
/*
bloco de comentario 
acaba
*/
const nome = "Luis"   //não pode alterar o valor
let cidade = "Limeira" // pode mudar 
var endereco = "Rual tal"

cidade = "Campinas"
//nodenome = "Luis"

const idade = 25
let situacao = true
let resultado = null
let salario = 1545.90

console.log(typeof nome)
console.log(typeof cidade)
console.log(typeof situacao)
console.log(typeof idade)
console.log(typeof resultado)
console.log(typeof salario)
console.log(typeof cargo)

//

function parImpar(numero) {

    const restoDaDivisao = numero % 2
    if (restoDaDivisao == 0) {
        return ("O número informado é par")
    } else {
        return ("O número informado é impar")
    }
}
function parImparTernario(numero) {

    const restoDaDivisao = numero % 2
    let retorno = ""

    //Operador ternário.Forma alternativa e simplificada de fazer um IF

    restoDaDivisao == 0
        ? returno = "O número informado é par"
        : returno = "O número informado é impar"

    return retorno
}

console.log(parImparTernario(48))


function tabuada() {
    for (let a = 1; a <= 10; a++) {
        console.log(`\nTabuada do ${a}\n`)
        for (let b = 1; b <= 10; b++) {
            let resultado = a * b

            /*consle.log(a + " x " + b + " = " + resultado) // concatenação
            
            interpolação com template string*/

            console.log(`${a}  x  ${b} =  ${resultado}`)
        }
    }
}

tabuada()


function listaDeFrutas() {

}