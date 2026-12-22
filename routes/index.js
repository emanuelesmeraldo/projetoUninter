const express = require('express');
const router = express.Router();

const authRoutesLogin = require('./auth/login');
// const comprasRoutes = require('./compras/compras'); // quando exportar o router de compras

router.use('/', authRoutesLogin);
// router.use('/compras', comprasRoutes);

module.exports = router;