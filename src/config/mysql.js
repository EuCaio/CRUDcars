const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: 'localhost',
    port: 3307,
    user: 'root',
    password: 'root',
    database: 'loja_de_carros'
});

module.exports = pool; //Mysql ão precisa de conect explícito

//singleton- cria uma única ionstancia
//da conexão dos banco de dados ou touras conex~es, na nossa aplicação.

// npm install mysql2