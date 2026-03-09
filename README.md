# 🧾 Order API

API REST para gerenciamento de pedidos desenvolvida com Node.js, Express e MongoDB.

## 🚀 Tecnologias utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose

## 📦 Instalação

Clone o repositório:

git clone https://github.com/LucasRob-AI/order-api.git

Entre na pasta do projeto:

cd order-api

Instale as dependências:

npm install

Execute o servidor:

node server.js

O servidor iniciará em:

http://localhost:3000

---

## 📌 Rotas da API

### Listar pedidos

GET /orders

Retorna todos os pedidos cadastrados.

---

### Criar pedido

POST /orders

Body JSON:

{
  "product": "Mouse",
  "quantity": 2,
  "price": 150
}

---

### Atualizar pedido

PUT /orders/:id

Body JSON:

{
  "product": "Mouse Gamer",
  "quantity": 3,
  "price": 250
}

---

### Deletar pedido

DELETE /orders/:id

Remove um pedido do banco de dados.

---

## 🧪 Testes

A API pode ser testada utilizando o Postman.

Base URL:

http://localhost:3000

---

## 📂 Estrutura do projeto

order-api  
│  
├── models  
│   └── Order.js  
│  
├── server.js  
├── package.json  
└── README.md  

---

## 👨‍💻 Autor

Lucas Roberto  
Analista e Desenvolvedor de Sistemas
Desenvolvedor Backend

Projeto desenvolvido como desafio técnico utilizando Node.js, Express e MongoDB.