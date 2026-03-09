# API de Pedidos

API REST desenvolvida com Node.js, Express e MongoDB para gerenciamento de pedidos.

## Tecnologias utilizadas

* Node.js
* Express
* MongoDB
* Mongoose

## Instalação

1. Clone o repositório

git clone https://github.com/SEU-USUARIO/api-pedidos-node.git

2. Entre na pasta

cd api-pedidos-node

3. Instale dependências

npm install

4. Inicie o MongoDB

5. Rode o servidor

node server.js

Servidor rodará em:

http://localhost:3000

## Endpoints

POST /order
Criar pedido

GET /order/list
Listar pedidos

GET /order/:id
Buscar pedido

PUT /order/:id
Atualizar pedido

DELETE /order/:id
Deletar pedido


## Documentação da API

A documentação Swagger pode ser acessada em:

http://localhost:3000/api-docs