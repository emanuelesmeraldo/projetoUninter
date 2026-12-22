/*requisões node*/

//variaveis de ambiente
 require('dotenv').config();

// requires do express
const express = require("express")



//requisição do jwt
const jwt = require('jsonwebtoken')

/// encriptação
const bcrypt = require('bcryptjs')


///modulo pessoal para conexão com o banco de dados
const { pool } = require('../conecta_DB/conecta')

/*------------------*/



///configurrção basica servidor
const app = express()

app.use(express.json())


// variavel para armazenar temporariamente os usuarios

const users = [];


///// testeeeeee
app.post('/teste', async (req, res) => {
  const { email, senha } = req.body

  const [teste] = await pool.execute(
    'SELECT id, email, senha FROM usuarios WHERE email = ? LIMIT 1',
    [email]
  );
  if (!teste) {
    return res.status(400).json({ teste: teste[0].email })
  }else{
    return res.status(200).json({funcionou:"funcionou"})
  }


})

/// rota do sistema de vericaçaão de login

app.post('/login', async (req, res) => {
 
  //recebe as informações para login
  const { email, senha } = req.body;



  ///consulta no banco se tem exite o usuario
  const [usuario] = await pool.execute(
    'SELECT id, senha FROM usuarios WHERE email = ? LIMIT 1',
    [email]
  );

  ///caso não tenha
  if (usuario[0].email = undefined) {
    return res.status(401).json({ erro: 'Credenciais email inválidas.'+ usuario[0].email });
  }


  ///verifica a senha
  const verificaSenha = await bcrypt.compare(senha, usuario[0].senha)

  if (!verificaSenha) {
     
    return res.status(401).json({ erro: 'credenciais senha invalidas' })

  } else {

  ///se der tudo certo gera o token
    const token = jwt.sign(
      {
        id: usuario[0].id,

        email: usuario[0].email
      },

      process.env.JWT_SECRET,


      { expiresIn: '1h' }
    );

    res.json({ token });

  }


});


/// rota para cadastrar novo usuario

app.post('/newUser', async (req, res) => {
  try {
    //pega informações da rota 
    const { email, senha } = req.body;


    ///verificação  se email e senha não estão vazios
    if (!email || !senha) {
      return res.status(400).json({ erro: 'E-mail e senha são obrigatórios.' });
    }


    ///verifica se já existe algum usuario iigual cadastrado.
    const [usuario] = await pool.execute(
      'SELECT id FROM usuarios WHERE email = ? LIMIT 1',
      [email]
    );

    if (usuario.length > 0) {
      return res.status(409).json({ erro: 'E-mail já cadastrado.' });
    }

    // função que cadastra novos ususarios no DB
    async function cadastrarNovoUsusario(email, senha) {


      // Criptografa a senha antes de salvar
      senha = await bcrypt.hash(senha, 10);

      const cadastro = pool.execute(
        'INSERT INTO usuarios (email, senha) VALUES (?, ?)',
        [email, senha]
      );
      res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!', });

    }


    /// SE DER TUDO CERTO CHAMA ESSA FUNÇÃO
    cadastrarNovoUsusario(email, senha)

  } catch {

    ////FALTA TRATAR OS ERROS
    console.log("erro")
  }
});



/// EPAÇO RESERVADOR PARA CONFIGURAÇÕES DE CADASTRO DE USUARIO.











































const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));