const express = require('express')
const router = express.Router()
const Order = require('../models/Order')

// Criar pedido
router.post('/', async (req, res) => {

  try {

    const data = req.body

    const mappedOrder = {
      orderId: data.numeroPedido,
      value: data.valorTotal,
      creationDate: data.dataCriacao,
      items: (data.items || []).map(item => ({
        productId: Number(item.idItem),
        quantity: item.quantidadeItem,
        price: item.valorItem
      }))
    }

    const order = new Order(mappedOrder)

    await order.save()

    res.status(201).json(order)

  } catch (error) {

    console.log(error)
    res.status(500).json({ erro: error.message })

  }

})

// Listar pedidos
router.get('/list', async (req, res) => {

  try {

    const orders = await Order.find()

    res.json(orders)

  } catch (error) {

    res.status(500).json({ erro: error.message })

  }

})

// Buscar pedido por ID
router.get('/:id', async (req, res) => {

  try {

    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({
        erro: "Pedido não encontrado"
      })
    }

    res.status(200).json(order)

  } catch (error) {

    res.status(400).json({
      erro: "ID inválido"
    })

  }

})

// Atualizar pedido
router.put('/:id', async (req, res) => {

  try {

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(order)

  } catch (error) {

    res.status(500).json({ erro: error.message })

  }

})

// Deletar pedido
router.delete('/:id', async (req, res) => {

  try {

    await Order.findByIdAndDelete(req.params.id)

    res.json({ mensagem: "Pedido deletado com sucesso" })

  } catch (error) {

    res.status(500).json({ erro: error.message })

  }

})

module.exports = router