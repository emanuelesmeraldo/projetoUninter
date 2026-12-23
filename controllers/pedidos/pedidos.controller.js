
const canaisDePedido = ['TOTEM', 'APP', 'BALCAO','PICKUP','WEB']


async function controllerCriarPedido(requisi,resposta) {
    

    const verificaCanais = canaisDePedido.find(requisi.canalPedido)

    if (verificaCanais==undefined){

       // resposta.send("canal de compra inexistente")
    }
   
     
       
    
    
}

module.exports = {controllerCriarPedido}