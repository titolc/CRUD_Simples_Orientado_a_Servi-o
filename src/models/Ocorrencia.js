const mongoose = require('mongoose');

const ocorrenciaSchema = new mongoose.Schema({
    tipo: String,
    local: String,
    descricao: String,
    data: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Ocorrencia', ocorrenciaSchema);
