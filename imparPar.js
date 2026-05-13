const console = require("console")
const redline = require("readline")
const rl = redline.createInterface(
    {
        input: process.stdin,
        output: process.stdout

    }
)


function inicial() {

    rl.question("Digite um número:  ", (entrada)=>{
    const num =  Number(entrada)  
    
            // validação: não permitir letras
        if (entrada.trim() === "" || isNaN(entrada)) {
            console.log("Entrada inválida! Digite apenas números.")
            return inicial()
        }
        
        if(num % 2 === 0){
            console.log("Esté número é Par! ")
            return inicial()
        }else{
            console.log("Este número é Impar !")
            return inicial ()

            rl.close
        }
        })
    }
    inicial()