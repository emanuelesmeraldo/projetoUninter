const pool = require('../../config/conecta.js')



const canaisDePedido = ['TOTEM', 'APP', 'BALCAO','PICKUP','WEB']


async function controllerCriarPedido(req,res) {
    
    
//verifica se está sendo usa com canal de veda existente

    if (canaisDePedido.includes(req.canalPedido)){

    //verifica se o id do produto está correto
        if(res.clientId){
            i


        }
        return (res.send("ok"))
      
      
    }else{
         return res.status(404).send(req,'não encontrado');
    }

    
       
    
    
}

module.exports = {controllerCriarPedido}