const express = require('express');
const router = express.Router();
const EnlaceController = require('../../Controladores/enlace.controller');

router.post('/', EnlaceController.GuardarEnlace);

module.exports = router;
