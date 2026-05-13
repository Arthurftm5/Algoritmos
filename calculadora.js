
/*function somar(n1, n2){
    const resultado = n1 + n2
    return resultado
}

function subtrair(n1, n2){
    const resultado = n1 - n2
    return resultado
}

function multiplicar(n1, n2){
    const resultado = n1 * n2
    return resultado
}*/

/*function dividir(n1, n2){

    try{

        if (isNaN(n1) || isNaN(n2)){
            throw new Error ("Informe valores numéricos")
        }

        if (n2==0) {
            throw new Error ("Divisão por zero não é permitida")
        }
        const resultado = n1 / n2
        return resultado
    }catch(problema){
        console.error(problema.message)
        return null

    }



console.log(somar(15,25))
console.log(subtrair(15,25))
console.log(multiplicar(15,25))
console.log(dividir(15,0))
*/


// Função para somar.
function somar(n1, n2) {
    try {
 
        if (isNaN(n1) || isNaN(n2)) {
            throw new Error("Informe valores numéricos")
        }
    
        const resultado = n1 + n2
        return resultado
 
    } catch (problema) {
        console.error(problema.message)
        return null
    }
}
console.log(`Resultado da soma: ${somar("a", 25)}`)
 
//Função para subtrair.
function subtrair(n1, n2) {
    try {
 
        if (isNaN(n1) || isNaN(n2)) {
            throw new Error("Informe valores numéricos.")
        }
        const resultado = n1 - n2
        return resultado
 
    } catch (problema) {
        console.error(problema.message)
        return null
    }
}
 
console.log(`Resultado da subtração: ${subtrair("a", 5)}`)
 
//Função para multiplicar
function multiplicar(n1, n2) {
    try {
 
        if (isNaN(n1) || isNaN(n2)) {
            throw new Error("Informe valores numéricos.")
        }
        const resultado = n1 * n2
        return resultado
 
    } catch (problema) {
        console.error(problema.message)
        return null
 
    }
}
 
console.log(`Resultado da multiplicação: ${multiplicar("a", 10)}`)
 
//Função para dividir
 
function dividir(n1, n2) {
    try {
 
        if (isNaN(n1) || isNaN(n2)) {
            throw new Error("Informe valores numéricos.")
        }
        if (n2 == 0) {
            throw new Error("Não é possivel dividir por 0!")
        }
        const resultado = n1 / n2
        return resultado
 
    } catch (problema) {
        console.error(problema.message)
        return null
    }
}
 
console.log(`Resultado da divisão: ${dividir("a", 1)}`)


// && - e
// || - ou