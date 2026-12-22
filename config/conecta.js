const path  = require('path')
const mysql = require('mysql2/promise')


//restringi a localizção das variaveis de ambiente
require('dotenv').config({
    path: path.resolve(__dirname, '../../.env')

});

/// função de conecção com o banco de dados
 

const pool= mysql.createPool({
  host: process.env.BD_HOST,
  port: Number(process.env.BD_PORT) || 3306,
  user: process.env.BD_USER, 
  password: process.env.BD_PASSWORD,
  database: process.env.BD_NAME,
  

})

async function testConnection() {
  const connection = await pool.getConnection();
  try {
    await connection.ping();
    return true;
  } finally {
    connection.release();
  }
}

module.exports = {
  pool,
  testConnection,
};




