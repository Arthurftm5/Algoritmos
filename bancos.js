
// importar os sistemas de arquivos q vem de (File System) do Node.js (nativo)
// importe é geralmente colocado no começo do código 

const fs = require("fs")

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"

async function listarBancos(){
    try{
        
    
    const resposta = await fetch("https://brasilapi.com.br/api/banks/v1")

    if (!resposta.ok){
        throw new Error("Deu erro ao consultar a API")
    }
    
    // resposta é sabor objeto
    //listaDeBancos é um objeto 
    // .json() faz esta conversão

    const listaDeBancos = await resposta.json()

    //chamar a função para criar o arquivo .md
    gerarMarkdown(listaDeBancos)

    /*console.log("Lista de bancos no Brasil:")
    listaDeBancos.forEach((objBanco) => {
        console.log(`Cod: ${objBanco.code}| Nome: ${objBanco.fullName}`)
    })*/
    }catch(erro){
        console.error(erro.message)
    }
}


function gerarMarkdown(listaDeBancos){
    try{

        // Cabeçalho do markdown

        let markdown = "# Lista de Bancos do Brasil\n \n"

        // Tabela com os dados dos bancos 

        markdown += "| Código | Nome |\n"
        markdown += "| --- | --- |\n"

        // o += ele significa acrescente isso 

        listaDeBancos.forEach((objBanco)=>{
            markdown += `| ${objBanco.code || "-" } | ${objBanco.name} |\n`
        })

        // Gravar o arquivo em disco

        fs.writeFileSync("bancos1.md", markdown, "utf-8") 
        // UTF-8 - A codificação padrão que aceita praticamente qualquer caractere de qualquer idioma, incluindo símbolos e emojis 
        console.log("Arquivo bancos.md gerado com sucesso! ")

    }catch(erro){
        console.error(erro.message)
    }
}
const fs = require("fs")

async function listarBancos() {

    try {

        const resposta = await fetch("https://brasilapi.com.br/api/banks/v1")

        if (!resposta.ok) {
            throw new Error("Erro ao consultar API")
        }

        const listaDeBancos = await resposta.json()

        gerarMarkdown(listaDeBancos)

    } catch (erro) {

        console.error(erro.message)
    }
}

function gerarMarkdown(listaDeBancos) {

    let markdown = "# Lista de Bancos do Brasil\n\n"

    markdown += "| Código | Nome |\n"
    markdown += "| --- | --- |\n"

    listaDeBancos.forEach((banco) => {

        markdown += `| ${banco.code || "-"} | ${banco.name} |\n`
    })

    fs.writeFileSync("bancos.md", markdown, "utf-8")

    console.log("Arquivo markdown criado com sucesso!")
}

listarBancos() 

const fs = require("fs")

async function listarBancos() {

    try {

        const resposta = await fetch("https://brasilapi.com.br/api/banks/v1")

        if (!resposta.ok) {
            throw new Error("Erro ao consultar API")
        }

        const listaDeBancos = await resposta.json()

        gerarMarkdown(listaDeBancos)

    } catch (erro) {

        console.error(erro.message)
    }
}

function gerarMarkdown(listaDeBancos) {

    let markdown = "# Lista de Bancos do Brasil\n\n"

    markdown += "| Código | Nome |\n"
    markdown += "| --- | --- |\n"

    listaDeBancos.forEach((banco) => {

        markdown += `| ${banco.code || "-"} | ${banco.name} |\n`
    })

    fs.writeFileSync("bancos.md", markdown, "utf-8")

    console.log("Arquivo markdown criado com sucesso!")
}


listarBancos() // chama a função