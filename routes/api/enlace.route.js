const express = require('express');
const router = express.Router();
const EnlaceController = require('../../Controladores/enlace.controller');

router.post('/', EnlaceController.GuardarEnlace);
router.get('/', function(req, res){
	res.render('enlace', {
		title: 'Enlaces',
		message: 'Bienvenido al formulario de enlaces',
		message_submit: ''
	});
});

module.exports = router;
