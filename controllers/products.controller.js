const service = require('../services/products.service');

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         id: { type: integer, example: 1 }
 *         rawName: { type: string, example: "נעלי ספורט Nike Air Max" }
 *         rawDescription: { type: string, example: "נעליים נוחות לריצה" }
 *         barcode: { type: string, example: "1234567890123" }
 *         status: { type: string, example: "pending", description: "ready | pending" }
 *         category: { type: string, example: "נעליים" }
 *         image: { type: string, example: "https://..." }
 *         aiDescription: { type: string, nullable: true }
 *         aiTags:
 *           type: array
 *           items: { type: string }
 *         aiSEO: { type: string, nullable: true }
 *         confidence: { type: number, format: double, example: 0.92 }
 *         targetAudience: { type: string, nullable: true, example: "runners" }
 *         createdAt: { type: string, format: date-time }
 *         isOverridden: { type: boolean, example: false }
 *
 *     CreateProductDto:
 *       type: object
 *       required: [rawName]
 *       properties:
 *         rawName: { type: string }
 *         rawDescription: { type: string }
 *         barcode: { type: string }
 *         category: { type: string }
 *         image: { type: string }
 *
 *     UpdateProductDto:
 *       type: object
 *       properties:
 *         rawName: { type: string }
 *         rawDescription: { type: string }
 *         aiDescription: { type: string }
 *         aiTags:
 *           type: array
 *           items: { type: string }
 *         aiSEO: { type: string }
 *         targetAudience: { type: string }
 *         category: { type: string }
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     tags: [Products]
 *     summary: List products
 *     parameters:
 *       - in: query
 *         name: searchTerm
 *         schema: { type: string }
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [all, ready, pending] }
 *     responses:
 *       200:
 *         description: Products list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Product' }
 */
exports.getProducts = async (req, res) => {
  const { searchTerm = '', status = 'all' } = req.query;
  res.json(await service.getProducts(searchTerm, status));
};

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     tags: [Products]
 *     summary: Get product by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Product
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Product' }
 *       404:
 *         description: Not found
 */
exports.getProductById = async (req, res) => {
  const p = await service.getProductById(+req.params.id);
  if (!p) return res.status(404).json({ message: 'מוצר לא נמצא' });
  res.json(p);
};

/**
 * @swagger
 * /api/products:
 *   post:
 *     tags: [Products]
 *     summary: Create product
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateProductDto' }
 *     responses:
 *       201:
 *         description: Product created
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Product' }
 *       400:
 *         description: Validation error
 */
exports.createProduct = async (req, res) => {
  if (!req.body || !req.body.rawName)
    return res.status(400).json({ message: 'שם המוצר חובה' });

  const created = await service.createProduct(req.body);
  res.status(201).json(created);
};

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     tags: [Products]
 *     summary: Update product
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/UpdateProductDto' }
 *     responses:
 *       200:
 *         description: Updated product
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Product' }
 *       404:
 *         description: Not found
 */
exports.updateProduct = async (req, res) => {
  const p = await service.updateProduct(+req.params.id, req.body || {});
  if (!p) return res.status(404).json({ message: 'מוצר לא נמצא' });
  res.json(p);
};

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     tags: [Products]
 *     summary: Delete product
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204:
 *         description: Deleted
 *       404:
 *         description: Not found
 */
exports.deleteProduct = async (req, res) => {
  const ok = await service.deleteProduct(+req.params.id);
  if (!ok) return res.status(404).json({ message: 'מוצר לא נמצא' });
  res.sendStatus(204);
};

/**
 * @swagger
 * /api/products/{id}/analyze:
 *   post:
 *     tags: [Products]
 *     summary: Run AI analysis (dummy)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Product after analysis
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Product' }
 *       404:
 *         description: Not found
 */
exports.runAIAnalysis = async (req, res) => {
  const p = await service.runAIAnalysis(+req.params.id);
  if (!p) return res.status(404).json({ message: 'מוצר לא נמצא' });
  res.json(p);
};

/**
 * @swagger
 * /api/products/import:
 *   post:
 *     tags: [Products]
 *     summary: Import products
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items: { $ref: '#/components/schemas/CreateProductDto' }
 *     responses:
 *       200:
 *         description: Imported products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Product' }
 *       400:
 *         description: Validation error
 */
exports.importProducts = async (req, res) => {
  if (!Array.isArray(req.body) || req.body.length === 0)
    return res.status(400).json({ message: 'אין מוצרים ליבוא' });

  const imported = await service.importProducts(req.body);
  res.json(imported);
};

/**
 * @swagger
 * /api/products/stats/overview:
 *   get:
 *     tags: [Products]
 *     summary: Get overview stats
 *     responses:
 *       200:
 *         description: Stats
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total: { type: integer }
 *                 analyzed: { type: integer }
 *                 ready: { type: integer }
 *                 pending: { type: integer }
 */
exports.getStats = async (req, res) => {
  res.json(await service.getStats());
};
