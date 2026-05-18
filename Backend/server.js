import express from 'express';
import cors from 'cors';
import pool from './db.js';
const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Funcionando')
})

app.get('/clientes', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT * FROM clientes')
        res.json(resultado.rows)
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})

app.post('/clientes', async (req, res) => {
    const { nome, email } = req.body
    try {
        const resultado = await pool.query('INSERT INTO clientes (nome, email) VALUES ($1, $2) RETURNING *', [nome, email])
        res.status(201).json(resultado.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})
app.get('/clientes/:id', async (req, res) => {
    const { id } = req.params 
    try {
        const resultado = await pool.query('SELECT * FROM clientes WHERE id = $1', [id])
        res.json(resultado.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})

app.put('/clientes/:id', async (req, res) => {
    const { id } = req.params 
    const { nome, email } = req.body
    try {
        const resultado = await pool.query('UPDATE clientes SET nome = $1, email = $2 WHERE id = $3 RETURNING *', [nome, email, id])
        res.json(resultado.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})
app.delete('/clientes/:id', async (req, res) => {
    const { id } = req.params
    try {
        await pool.query('DELETE FROM clientes WHERE id = $1', [id])
        res.status(204).send()
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})
//pegar pedidos com o nome do clientes
app.get('/pedidos', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT pedidos.id, pedidos.produto, pedidos.valor, pedidos.status, pedidos.cliente_id, clientes.nome AS cliente_nome FROM pedidos JOIN clientes ON pedidos.cliente_id = clientes.id')
        res.json(resultado.rows)
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})


app.post('/pedidos', async (req, res) => {
    const {produto, valor, status, cliente_id} = req.body
    const clienteExistente = await pool.query('SELECT * FROM clientes WHERE id = $1', [cliente_id])
    if (clienteExistente.rows.length === 0) {
        return res.status(400).json({ message: 'Cliente não encontrado' })
    }
    try {
        const resultado = await pool.query('INSERT INTO pedidos (produto, valor, status, cliente_id) VALUES ($1, $2, $3, $4) RETURNING *', [produto, valor, status, cliente_id])
        res.status(201).json(resultado.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})
app.put('/pedidos/:id', async (req, res) => {
    const { id } = req.params 
    const { produto, valor, status, cliente_id } = req.body
    const clienteExistente = await pool.query('SELECT * FROM clientes WHERE id = $1', [cliente_id])
    if (clienteExistente.rows.length === 0) {
        return res.status(400).json({ message: 'Cliente não encontrado' })
    }
    try {        const resultado = await pool.query('UPDATE pedidos SET produto = $1, valor = $2, status = $3, cliente_id = $4 WHERE id = $5 RETURNING *', [produto, valor, status, cliente_id, id])
        res.json(resultado.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).send('Erro interno do servidor')
    }
})
app.listen(3002, () => {
    console.log('Servidor rodando na porta 3002')
})