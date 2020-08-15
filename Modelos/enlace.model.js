const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const enlaceSchema = new Schema({
	enlace: String,
	descripcion: String,
	fecha: Date
});

const Enlace = mongoose.model('Enlace', enlaceSchema, 'enlace');

module.exports = Enlace;
