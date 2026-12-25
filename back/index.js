const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());

const pool = new Pool({
    user: 'admin',
    host: 'db',
    database: 'mydb',
    password: 'secret',
    port: 5432,
});

app.get('/api/items', async (req, res) => {
    const result = await pool.query('SELECT * FROM items');
    res.json(result.rows);
});

app.listen(5000);
