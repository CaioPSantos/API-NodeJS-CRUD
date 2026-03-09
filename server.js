const swaggerUi = require('swagger-ui-express')
const swaggerSpec = require('./docs/swagger')
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const orderRoutes = require('./routes/orderRoutes')

const app = express()

app.use(cors())
app.use(express.json())

// conexão com MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/orders')
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.log(err))

// rota inicial
app.get('/', (req, res) => {
  res.send('API de pedidos funcionando 🚀')
})

// rotas de pedidos
app.use('/order', orderRoutes)

//
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// iniciar servidor
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
})