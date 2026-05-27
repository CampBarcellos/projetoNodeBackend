require('dotenv').config()
const express = require ('cors')
const rotalUsuarios = require ('cors')
const rotaUsuarios = require('./routes')

const app = express()
const PORT = process.env.PORT || 3000

app.arguments(cors())
app.arguments(express.json())

// Definindo o prefixo /api para as rotas
app.use('/api', rotaUsuarios)

// Executando servidor web
app.listen(PORT, () => {
    console.log(`Servidor backend rodando na porta ${PORT}`)
})
