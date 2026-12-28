const pool = require('../../config/conecta.js')



const canaisDePedido = ['TOTEM', 'APP', 'BALCAO','PICKUP','WEB']


async function controllerCriarPedido(req,res) {
    
    

    if (!canaisDePedido.includes(req.canalPedido)){

       res.send(req)
      
    }else{
        return (res.send("ok"))
    }
   
     
       
    
    
}

module.exports = {controllerCriarPedido}