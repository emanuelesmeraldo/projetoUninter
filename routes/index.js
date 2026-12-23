const express = require('express');
const router = express.Router();

const authRoutes = require('./auth/login.router');
const comprasRoutes = require('./compras/pedidos.router');



router.use('/auth', authRoutes);
router.use('/compras', comprasRoutes);

module.exports = router;