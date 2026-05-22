const express = require('express');
const Filme = require('../models/Filme');

const router = express.Router();

router.get('/filmes', async (req, res) => {
  try {
    const filmes = await Filme.findAll();
    res.json(filmes);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar filmes' });
  }
});

router.post('/filmes', async (req, res) => {
  try {
    const filme = await Filme.create(req.body);
    res.status(201).json(filme);
  } catch (error) {
    res.status(400).json({ erro: 'Erro ao cadastrar filme' });
  }
});

router.delete('/filmes/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const apagado = await Filme.destroy({
      where: { id }
    });

    if (apagado === 0) {
      return res.status(404).json({ erro: 'Filme não encontrado' });
    }

    res.json({ mensagem: 'Filme excluído com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao excluir filme' });
  }
});

module.exports = router;