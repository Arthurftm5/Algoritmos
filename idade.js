/*
Classificação de Idades
Objetivo:
Criar um algoritmo que receba um array de pessoas e suas idades,
separando-as em maiores de idade (>= 18) e menores de idade (< 18).
Calcular também a média das idades de cada grupo.
Instruções:
 - Declare um array com nomes de pessoas e outro com suas idades.
 - Percorra os arrays com um laço for ou forEach e verifique a idade de cada pessoa.
 - Separe em dois arrays distintos e calcule a soma das idades de cada grupo.
 - De cada grupo, exiba os nomes das pessoas, o total de pessoas e a média de idade.
*/

const pessoas = ["Lucas", "Mariana", "Pedro", "Júlia", "Rafael", "Sofia", "Thiago"]
const idades  = [17, 22, 15, 30, 19, 12, 25]

const maior = []
const menor = []
const media = []

pessoas.forEach((pessoa, indice) => {
    if(idades [indice] >= 18 ){
        maior.push(pessoa)  
    }else{
        menor.push(pessoa) 
    }
})

media.forEach()



// saber os maiores de idade
console.log("Maior de idade: ")
maior.forEach ((mai) => {
    console.log(`• ${mai} `) 
})

//menores de idade
console.log("Menor de idade: ")
menor.forEach ((men) => {
    console.log(`• ${men} `) 
})

//media maiores de idade
console.log("Media dos maiores de idade: ")
mediaMaior.forEach((mmai) => {
    console.log(`• ${mmai} `) 
})

//media menores de idade
console.log("Media dos menores de idade: ")
mediaMenor.forEach((mmen) => {
    console.log(`• ${mmen} `)
}) 


//fazer a soma dos maiores de idade 
console.log(`Total de maiores de idade : ${maior.length}`)
console.log(`Total de menores de idade : ${menor.length}`)
console.log(`Total de menores de idade : ${mediaMaior.length}`)
console.log(`Total de menores de idade : ${mediaMenor.length}`)
