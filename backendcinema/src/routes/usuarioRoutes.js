const express = require('express')
const router = express.Router()
const Usuario = require('../models/Usuario')

router.post('/', async (req, res) => {
  const { nome, email, senha } = req.body

  try {
    const usuarioExistente = await Usuario.findOne({
      where: { email }
    })

    if (usuarioExistente) {
      return res.status(400).json({
        erro: 'E-mail já cadastrado'
      })
    }

    const novoUsuario = await Usuario.create({
      nome,
      email,
      senha
    })

    return res.status(201).json(novoUsuario)
 } catch (erro) {
  console.log('ERRO COMPLETO:', erro)

  return res.status(500).json({
    erro: 'Erro ao criar usuário',
    detalhe: erro.message
  })
}}) 

module.exports = router