const pool = require('../../conecta_DB/conecta')
const express = require('express')








const app = express()


app.use(express.json())

app.get('/criarPedido', (req,res)=>{
    res.json(

        {
            'asdas':'emanuel',
            'teste':'emanuel'
        }
    )


})


const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));