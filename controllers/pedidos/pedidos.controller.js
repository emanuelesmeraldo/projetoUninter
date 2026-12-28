const pool = require('../../config/conecta.js')



const canaisDePedido = ['TOTEM', 'APP', 'BALCAO', 'PICKUP', 'WEB']


async function controllerCriarPedido(req, res) {
    const [user] = await pool.execute(
                'SELECT email from usuarios WHERE id = ? LIMIT 1',
                [req.clientId])

    //verifica se está sendo usa com canal de veda existente

    if (canaisDePedido.includes(req.canalPedido)) {

        //verifica se o id do produto está correto
        if (user[0] === undefined) {


            return res.status(404).send(req, 'usuarionão encontrado');
            


        }

        else {
            return (res.status(200).send("ok"))

        }

w 


    }

    else {
        return res.status(404).send(req, 'não encontrado');
    }





}

module.exports = { controllerCriarPedido }