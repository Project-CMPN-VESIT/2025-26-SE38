const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',   // IMPORTANT
  database: 'swachhsetu'
});

module.exports = pool;