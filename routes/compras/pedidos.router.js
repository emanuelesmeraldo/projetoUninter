const express = require("express")
const router = express.Router();
const {controllerCriarPedido} = require('../../controllers/pedidos/pedidos.controller')

const jwt = require('jsonwebtoken')

/// const verificaJwt = require('./middleware/verificajwt')


router.post('/criarPedido',(req,res)=>{
    //função par verificar se está autenticado no jwt
    //const verific = verificaJwt()
    controllerCriarPedido(req.body,res)
    
    


})


module.exports = router;