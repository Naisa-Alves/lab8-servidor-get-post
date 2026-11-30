const express = require('express');
const path = require('path');

const app = express();
const PORT = 80;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Projects.html'));
});

app.get('/cadastra', (req, res) => {
  res.sendFile(path.join(__dirname, 'cadastro.html'));
});

app.post('/cadastra', (req, res) => {
  const { usuario, email, senha } = req.body;
  res.render('resposta', {
    status: usuario && email && senha ? 'Cadastro realizado com sucesso!' : 'Preencha todos os campos do cadastro.',
    usuario
  });
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

app.post('/login', (req, res) => {
  const { usuario, senha } = req.body;
  const loginValido = Boolean(usuario && senha);

  res.render('resposta', {
    status: loginValido ? 'Login realizado com sucesso!' : 'Falha no login.',
    usuario
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
