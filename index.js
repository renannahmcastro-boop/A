/* 
Instale as bibliotecas e o cliente de API:
npm init
npm i express
Procure pela extensão RapidAPI Client no VSCode.
*/
// Para executar a API no terminal: node index.js
// Link para testar a API: http://localhost:3000/rota
const express = require("express")
const app = express()
const port = 3000
app.use(express.json()) // configura API para usar JSON.
const fs = require('fs') // importa leitura e escrita de arquivos.

const ARQUIVO_BD = "bd_musicas.json"

app.post("/musica", (req, res) => {
    const musica = req.body
    try {
        const bd = JSON.parse(fs.readFileSync(ARQUIVO_BD, "utf8"))
        bd.push(musica)
        fs.writeFileSync(ARQUIVO_BD, JSON.stringify(bd, null, 2), "utf8")
        res.status(201).json({ resposta: "Música cadastrada com sucesso!" })
    }catch (erro) {
        res.status(500).json({ erro: erro.message })
    
}})

app.get("/musica", (req, res) => {
    try {
        const bd = JSON.parse(fs.readFileSync(ARQUIVO_BD, "utf8"))
        res.status(200).json({ resposta: bd })
    }catch (erro) {
        res.status(500).json({ erro: erro.message })
}})

app.get("/musica/:id", (req, res) => {
    const id = req.params.id
    try {
        const bd = JSON.parse(fs.readFileSync(ARQUIVO_BD, "utf8"))
        const musica = bd.find((musica) => musica.id == id)
        if (!musica) {
            return res.status(404).json({ erro: "Música não existe no BD!" })
        }
        res.status(200).json({ resposta: musica })
    }catch (erro) {
        res.status(500).json({ erro: erro.message })
}})

app.delete("/musica/:id", (req, res) => {
    const id = req.params.id
    try {
        const bd = JSON.parse(fs.readFileSync(ARQUIVO_BD, "utf8"))
        const indiceMusica = bd.findIndex((musica) => musica.id == id)
        if (indiceMusica == -1) {
            return res.status(404).json({ erro: "Música não existe!" })
        }
        bd.splice(indiceMusica, 1)
        fs.writeFileSync(ARQUIVO_BD, JSON.stringify(bd, null, 2), "utf8")
        res.status(200).json({ resposta: "Música removida com sucesso!" })
    }catch (erro) {
        res.status(500).json({ erro: erro.message })
}})

// Execução da API:
app.listen(port, ()=>{
    console.log("API rodando na porta " + port)
})