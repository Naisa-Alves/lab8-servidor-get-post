const express = require('express');
const path = require('path');

const app = express();
const PORT = 80;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Rota principal -> página de projetos
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Projects.html'));
});

// Rota GET /cadastra -> formulário de cadastro
app.get('/cadastra', (req, res) => {
  res.sendFile(path.join(__dirname, 'cadastro.html'));
});

// Rota POST /cadastra -> recebe dados do formulário de cadastro
app.post('/cadastra', (req, res) => {
  const { usuario, email, senha } = req.body;
  res.render('resposta', {
    status: usuario && email && senha ? 'Cadastro realizado com sucesso!' : 'Preencha todos os campos do cadastro.',
    usuario
  });
});

// Rota GET /login -> página de login
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

// Rota POST /login -> valida e renderiza status no template EJS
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
