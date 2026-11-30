
import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

const pool = new Pool(
  process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL
      }
    : {
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT)
      }
);

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL error:', err);
});

pool.connect((err, client, release) => {
  if (err) {
    return console.error('Database connection error:', err.message);
  }

  console.log('PostgreSQL connected successfully!');
  release();
});

export default pool;
