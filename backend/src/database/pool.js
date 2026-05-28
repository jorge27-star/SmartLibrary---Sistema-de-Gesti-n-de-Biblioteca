const { Pool } = require('pg');
const { DB_CONFIG } = require('../config');

const pool = new Pool(DB_CONFIG);

pool.on('error', (error) => {
  console.error('PostgreSQL pool error', error);
});

module.exports = pool;
