const express = require('express');
const router = express.Router();
const noticiasController = require('../controllers/noticiasController');
const { verificarToken } = require('../middleware/auth');

router.get('/', noticiasController.obtenerTodas);
router.get('/:id', noticiasController.obtenerPorId);
router.post('/', verificarToken, noticiasController.crear);
router.put('/:id', verificarToken, noticiasController.actualizar);
router.delete('/:id', verificarToken, noticiasController.eliminar);

module.exports = router;
