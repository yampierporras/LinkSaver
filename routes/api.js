const express = require('express');
const router = express.Router();

var EnlaceRouter = require('./api/enlace.route');

router.use('/enlace', EnlaceRouter);

module.exports = router;
