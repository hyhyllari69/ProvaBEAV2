const express = require("express")
const app = express()
const port = 3000
app.use(express.json()) 
const fs = require('fs') 


app.get("/filmes", (req,res)=>{
    try{
        const filmes = JSON.parse(fs.readFileSync('filmes.json', 'utf-8'))
        res.status(200).json(filmes)
    }catch(error){
        res.status(500).json({resposta: error.message})
    }
})

app.get("/filmes/:id", (req,res)=>{
    const id = req.params.id
    try{
        const filmes = JSON.parse(fs.readFileSync('filmes.json', 'utf-8'))
        const filme_encontrado = filmes.find((filme) => filme.id == id)
        if (!filme_encontrado){
            res.status(404).json({erro:"Filme não encontrado :("})
        }
        res.status(200).json(filme_encontrado)
    }catch(error){
        res.status(500).json({resposta: error.message})
    }
})

app.post("/filmes", (req,res)=>{
    const filme = req.body
    if (!filme || Object.keys(filme).length === 0){
        res.status(400).json({resposta:"Body não preenchido"})
    }else{
        try{
            const bd = JSON.parse(fs.readFileSync('filmes.json', 'utf-8'))
            bd.push(filme)
            fs.writeFileSync('filmes.json', JSON.stringify(bd), 'utf-8')
            res.status(201).json({resposta:"Filme cadastrado com sucesso!"})
        }catch(error){
            res.status(500).json({reposta: error.message})
        }
    }
})

app.delete("/filmes/:id", (req,res)=>{
    const id = req.params.id
    const dados = req.body
    try{
        const filmes = JSON.parse(fs.readFileSync('filmes.json', 'utf-8'))
        const indice_filme = filmes.findIndex((filme)=> filme.id == id)
        if (indice_filme ==-1){
            return res.status(404).json({reposta:"Filme não encontrado :("})
        }
        filmes.splice(indice_filme, 1)
        fs.writeFileSync('filmes.json', JSON.stringify(filmes), 'utf-8')
        res.status(200).json({resposta:"Filme removido!"})
    }catch(error){
        res.status(500).json({resposta: error.message})
    }

})

app.get("/filmes/genero/:genero", (req,res)=>{
    const genero = req.params.genero
    try{
        const filmes = JSON.parse(fs.readFileSync('filmes.json', 'utf-8'))
        const filmes_encontrados = filmes.filter((filme)=> filme.genero == genero)
        if (filmes_encontrados.length == 0){
            res.status(404).json({resposta:"Não existem filmes desse gênero!"})
        }
        res.status(200).json(filmes_encontrados)
    }catch(error){
        res.status(500).json({resposta: error.message})
    }
})

app.listen(port, ()=>{
    console.log("API rodando na porta " + port)
})