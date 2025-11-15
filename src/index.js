require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();

const ocorrenciaRoutes = require('./routes/Ocorrencia')

const port = process.env.PORT || 3001;
const dbURI = process.env.MONGODB_URI;

app.use(express.json());

mongoose.connect(dbURI)
    .then(() => {
        console.log('MongoDB conectado com sucesso!');
    })
    .catch((err) => {
        console.error('Erro ao conectar no MongoDB', err.message)
    });

app.get('/', (req, res) => {
    res.send('API rodando')
});

app.use('/Ocorrencia', ocorrenciaRoutes);

app.listen(port, () => {
    console.log(`Servidor escutando na porta http://localhost:${port}`)
});
