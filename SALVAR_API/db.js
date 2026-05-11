import pg from 'pg';
const { Pool } = pg;
const pool = new Pool({
    user: 'postgres',
    password: 'senai',
    host: 'localhost',
    database: 'postgres',
    port: '5433 '
})

export default pool;