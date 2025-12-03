const express = require('express');
const router = express.Router();
const galeriaController = require('../controllers/galeriaController');
const { verificarToken } = require('../middleware/auth');

router.get('/', galeriaController.obtenerTodas);
router.get('/categorias/all', galeriaController.obtenerCategorias);
router.get('/:id', galeriaController.obtenerPorId);
router.post('/', verificarToken, galeriaController.crear);
router.put('/:id', verificarToken, galeriaController.actualizar);
router.delete('/:id', verificarToken, galeriaController.eliminar);

module.exports = router;