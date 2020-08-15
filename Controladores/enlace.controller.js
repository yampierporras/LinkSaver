const EnlaceService = require('../Servicios/enlace.service');

exports.GuardarEnlace = async function(req , res, next) {

	const enlace = {
		enlace: req.body.enlace,
		descripcion: req.body.descripcion,
		fecha: new Date(req.body.fecha)
	};

	try {

		let enlaceGuardado = await EnlaceService.GuardarEnlace(enlace);

		res.render('enlace', {
			title: 'Enlaces',
			message: 'Bienvenido al formulario de enlaces',
			message_submit: 'Se ha guardado el enlace correctamente.'
		});

		// return res.status(201).json({
		// 	status: 201,
		// 	data: enlaceGuardado,
		// 	message: 'Se ha guardado el enlace correctamente.'
		// });

	} catch (e) {
		res.render('enlace', {
			title: 'Enlaces',
			message: 'Bienvenido al formulario de enlaces',
			message_submit: e.message
		});
		// return res.status(400).json({status: 400, message: e.message});
	}

}
