const fs = require("fs")

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"

async function listarFeriadosNacionais(){

    try{
        
        const resposta = await fetch("https://brasilapi.com.br/api/feriados/v1/2026")
        if (!resposta.ok){
        throw new Error("Deu erro ao consultar a API")
    }

     const listaDeFeriadosNacionais = await resposta.json()

    //chamar a função para criar o arquivo .md
    gerarMarkdown(listaDeFeriadosNacionais)

    console.log("Lista de feriados no Brasil:")
    listaDeFeriadosNacionais.forEach((objFeriados) => {
        console.log(`\n Data: ${objFeriados.date} \n Nome: ${objFeriados.name} \n Dia da semana: ${objFeriados.weekday}`)
    })
     }catch(erro){
        console.error(erro.message)
    }

}

function gerarMarkdown(listaDeFeriadosNacionais){
    try{// Cabeçalho do markdown
    
            let markdown = "# Lista de Feriados nacionais\n \n"
    
            // Tabela com os dados dos bancos 
    
            markdown += "| Data | Nome | Dia da semana |\n"
            markdown += "| --- | --- | --- |\n"
    
            // o += ele significa acrescente isso 
    
            listaDeFeriadosNacionais.forEach((objFeriados)=>{
                markdown += `| ${objFeriados.date } | ${objFeriados.name} | ${objFeriados.weekday}\n`
            })
    
            // Gravar o arquivo em disco
    
            fs.writeFileSync("feriadosNacionais1.md", markdown, "utf-8") 
            // UTF-8 - A codificação padrão que aceita praticamente qualquer caractere de qualquer idioma, incluindo símbolos e emojis 
            console.log("Arquivo feriadosNacionais.md gerado com sucesso! ")
    
        }catch(erro){
            console.error(erro.message)
        }
    }



listarFeriadosNacionais() // chama a função