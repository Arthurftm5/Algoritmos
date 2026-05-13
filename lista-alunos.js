// Aprovados e Reprovados
// Objetivo:
// Criar um algoritmo que receba um array de notas de alunos e os separe em
// dois grupos: aprovados (nota >= 7) e reprovados (nota < 7).
// Instruções:
// Declare um array com os nomes dos alunos e outro array com suas respectivas notas.
// Percorra os arrays com um laço for e verifique a nota de cada aluno.
// Separe os nomes em dois arrays distintos: um para aprovados e outro para reprovados.
// Exiba os dois grupos ao final, com os nomes e notas de cada aluno.
// Mostre também a quantidade de alunos em cada grupo.

const alunos = ["Arthur", "Ana", "João", "Maria", "Aisha", "Edwin", "Luis","Jó"]
const nota = [10.0, 5.0, 6.5, 8.2, 0.1, 6.8, 9.9, 3.9]

const aprovados = [] // criar um array vazio 
const reprovados = []

alunos.forEach((aluno, indice) => {
    if(nota[indice] >= 7 ){
        aprovados.push(aluno)  // adiciona um item ao final do array 
    }else{
        reprovados.push(aluno) // adiciona um item ao final do array
    }
})

// Exibir resultados 

console.log("Alunos aprovados: ")
aprovados.forEach ((ap) => {
    console.log(`• ${ap} `) //pra fazer a bolinha Alt + 0149, fica assim = •
})


console.log("Alunos reprovados: ")
reprovados.forEach ((rep) => {
    console.log(`• ${rep} `) 
})

console.log(`Total de alunos aprovados: ${aprovados.length}`)
console.log(`Total de alunos reprovados: ${reprovados.length}`)