<div align="center">

# 📝 Blog — Node.js, Express.js e EJS

**Um blog com CRUD completo de posts, renderizado no servidor com EJS e dados em MySQL.**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

[![🌐 Ver demo ao vivo](https://img.shields.io/badge/🌐_Ver_demo_ao_vivo-0a192f?style=for-the-badge&logoColor=64ffda)](https://intibohmann.github.io/Blog--Node.js-Express.js-e-EJS/)
&nbsp;
[![Abrir no GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/intibohmann/Blog--Node.js-Express.js-e-EJS)

</div>

---

## ✨ Funcionalidades

- 📃 **Listar posts** — do mais recente para o mais antigo, com resumo de cada um
- 🔎 **Ver post** — página individual com o conteúdo completo e a data de publicação
- ✍️ **Criar post** — editor de texto rico (Quill) com títulos, listas, links e blocos de código
- 🛠️ **Editar post** — formulário já preenchido com o conteúdo atual
- 🗑️ **Excluir post** — com confirmação antes de apagar
- 🛡️ **Sanitização** — o HTML enviado passa pelo `sanitize-html` antes de ir para o banco

> **Sobre a demo ao vivo:** o GitHub Pages só hospeda arquivos estáticos, então a pasta [`docs/`](docs/) traz uma versão em HTML/CSS/JS puro das mesmas telas, guardando os posts no `localStorage` do navegador em vez do MySQL. Para rodar o app original (Node + MySQL) sem instalar nada, use o botão do **Codespaces**.

## 🚀 Como rodar localmente

**Pré-requisitos:** [Node.js](https://nodejs.org/) 18+ e [MySQL](https://dev.mysql.com/downloads/) rodando.

```bash
# 1. Clone o repositório
git clone https://github.com/intibohmann/Blog--Node.js-Express.js-e-EJS.git
cd Blog--Node.js-Express.js-e-EJS

# 2. Instale as dependências
npm install

# 3. Crie o banco e a tabela
mysql -u root -p < banco/Blog.sql

# 4. Inicie o servidor
node app.js
```

Acesse **http://localhost:3000**.

Por padrão o app conecta em `localhost` com o usuário `root` sem senha, no banco `blog_db`. Para mudar, use variáveis de ambiente:

| Variável      | Padrão      |
|---------------|-------------|
| `DB_HOST`     | `localhost` |
| `DB_USER`     | `root`      |
| `DB_PASSWORD` | *(vazia)*   |
| `DB_NAME`     | `blog_db`   |

### ☁️ No GitHub Codespaces

Clique em **Abrir no GitHub Codespaces**. O ambiente sobe o Node e um MySQL com o `banco/Blog.sql` já importado e roda o `npm install`. Depois é só executar `node app.js` no terminal; a porta 3000 é encaminhada automaticamente.

### 🧪 Teste da demo

```bash
node docs/store.test.mjs
```

## 📁 Estrutura de pastas

```
.
├── app.js                 # Servidor Express: rotas e conexão com o MySQL
├── banco/
│   └── Blog.sql           # Criação do banco blog_db e da tabela posts
├── views/                 # Templates EJS
│   ├── index.ejs          # Lista de posts
│   ├── post.ejs           # Post individual
│   ├── create.ejs         # Formulário de novo post
│   └── edit.ejs           # Formulário de edição
├── public/css/style.css   # Estilos do app
├── docs/                  # Demo estática (GitHub Pages)
│   ├── index.html
│   ├── app.js             # Telas e roteamento por hash
│   ├── store.js           # CRUD sobre o localStorage
│   ├── store.test.mjs     # Testes do CRUD
│   └── style.css
└── .devcontainer/         # Configuração do GitHub Codespaces (Node + MySQL)
```

## 👤 Autor

Feito por **Inti Bohmann** — [@intibohmann](https://github.com/intibohmann)
