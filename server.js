const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// 🔐 ALTERE AQUI
const EMAIL_CORRETO = "bymadoff7@gmail.com";
const SENHA_CORRETA = "15683468646468";

// Página de login
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Login</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body {
          font-family: Arial;
          background: linear-gradient(135deg, #4e73df, #1cc88a);
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .box {
          background: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          width: 100%;
          max-width: 350px;
        }
        h2 {
          text-align: center;
        }
        input {
          width: 100%;
          padding: 10px;
          margin: 10px 0;
          border: 1px solid #ccc;
          border-radius: 5px;
        }
        button {
          width: 100%;
          padding: 10px;
          background: #4e73df;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }
        button:hover {
          background: #2e59d9;
        }
        .erro {
          color: red;
          text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="box">
        <h2>Login</h2>
        <form method="POST" action="/login">
          <input type="email" name="email" placeholder="Email" required>
          <input type="password" name="senha" placeholder="Senha" required>
          <button type="submit">Entrar</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

// Verificação do login
app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  if (email === EMAIL_CORRETO && senha === SENHA_CORRETA) {
    res.redirect("https://bymadoff.github.io/bymadoff/"); //
  } else {
    res.send(`
      <h3 style="color:red;text-align:center;">Login inválido!</h3>
      <div style="text-align:center;">
        <a href="/">Voltar</a>
      </div>
    `);
  }
});

// Rodar servidor
app.listen(3000, "0.0.0.0", () => {
  console.log("Servidor rodando em http://localhost:3000");
});