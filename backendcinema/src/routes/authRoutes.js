const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, senha } = req.body;

  try {
    const usuario = await Usuario.findOne({
      where: {
        email,
        senha
      }
    });

    if (!usuario) {
      return res.status(401).json({
        erro: 'E-mail ou senha incorretos'
      });
    }

    res.json({
      mensagem: 'Login realizado com sucesso',
      usuario
    });
  } catch (erro) {
    res.status(500).json({
      erro: 'Erro ao fazer login'
    });
  }
});

module.exports = router;