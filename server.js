const http = require('http');
const express = require('express');
const path = require('path');

const app = express();

// Habilita receber JSON no body
app.use(express.json());

// Serve arquivos estáticos da pasta "express"
app.use(express.static('express'));

// Rota principal – carrega o index.html
app.use('/', (req, res) => {
  res.sendFile(path.join(__dirname + '/express/index.html'));
});

const server = http.createServer(app);
const port = 3000;

server.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});
