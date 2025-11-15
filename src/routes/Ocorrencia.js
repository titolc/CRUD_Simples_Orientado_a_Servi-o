const express = require('express');
const router = express.Router();
const Ocorrencia = require('../models/Ocorrencia');

router.post('/', async (req, res) => {
  try {
    const { tipo, local, descricao } = req.body;

    const novaOcorrencia = new Ocorrencia({
      tipo,
      local,
      descricao
    });

    const ocorrenciaSalva = await novaOcorrencia.save();

    res.status(201).json(ocorrenciaSalva);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


router.get('/listar', async (req, res) => {
    try {
        const ocorrencias = await Ocorrencia.find();

        res.status(200).json(ocorrencias);

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
});

router.put('/:id', async (req, res) => {
    try {
        const idDaOcorrencia = req.params.id;
        const novosDados = req.body;

        const ocorrenciaAtualizada = await Ocorrencia.findByIdAndUpdate(
            idDaOcorrencia, 
            novosDados, 
            { new: true }
        );

        if (!ocorrenciaAtualizada) {
            return res.status(404).json({ message: "Ocorrência não encontrada." });
        }

        res.status(200).json(ocorrenciaAtualizada);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


router.delete('/:id', async (req, res) => {
    try {
        const idDaOcorrencia = req.params.id;

        const ocorrenciaRemovida = await Ocorrencia.findByIdAndDelete(idDaOcorrencia);

        if (!ocorrenciaRemovida) {
            return res.status(404).json({ message: "Ocorrência não encontrada." });
        }

        res.status(200).json({ message: "Ocorrência removida com sucesso." });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
