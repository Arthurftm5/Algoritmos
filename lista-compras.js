const listaProdutos = ["Arroz", "Feijão", "Macarrão", "Azeite", "Sal", "Farinha", "Açucar"]

// Para mostrar um item do array
//console.log(listaProdutos[2]) 
// no array o indice smp começa pelo 0 

//camelCase (variáveis e funções)
//PascalCase (Classes e Métodos em OO)
//Kebab-case (arquivos, HTML e CSS)
//snake_case (Python, banco de dados) lista_produtos


//Para percorrer o array e mostrar todos os itens

/* for(let item = 0; item < listaProdutos.length; item++ ){
    console.log(`${item} - ${listaProdutos[item]}`)
} */

// Para percorrer o array usando forEach

listaProdutos.forEach((produto, indice)=> {
    console.log(`${indice} - ${produto}`)
})



console.log(`Total de itens na lista: ${listaProdutos.length}`)
