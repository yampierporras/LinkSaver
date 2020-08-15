const Enlace = require('../Modelos/enlace.model');

exports.GuardarEnlace = async function(objeto) {

	const enlace = new Enlace({
		enlace: objeto.enlace,
		descripcion: objeto.descripcion,
		fecha: objeto.fecha
	});

	try {
		let enlaceGuardado = await enlace.save();
		return enlaceGuardado;
	} catch (e) {
		throw Error('Error al guardar enlace.');
	}

}
