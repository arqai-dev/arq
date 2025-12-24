backend/config/database.js// Database Configuration for ARQ Backend
// PostgreSQL connection pool setup

const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

// Create connection pool
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
[STAGE 1.2] Add backend/config/database.js - PostgreSQL connection pool  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'arq_db',
});

// Error handling for pool
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

// Test connection on startup
pool.query('SELECT NOW()', (err, result) => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('Database connected successfully:', result.rows[0]);
  }
});

module.exports = pool;
