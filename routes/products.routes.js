const express = require('express');
const router = express.Router();
const controller = require('../controllers/products.controller');

/**
 * @swagger
 * tags:
 *   - name: Products
 *     description: Products management
 */

router.get('/', controller.getProducts);

// IMPORTANT: put fixed routes BEFORE '/:id' to avoid conflicts
router.get('/stats/overview', controller.getStats);
router.post('/import', controller.importProducts);

router.get('/:id', controller.getProductById);
router.post('/', controller.createProduct);
router.put('/:id', controller.updateProduct);
router.delete('/:id', controller.deleteProduct);
router.post('/:id/analyze', controller.runAIAnalysis);

module.exports = router;
