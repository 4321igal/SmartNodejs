const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');

const productsRoutes = require('./routes/products.routes');
const { swaggerSpec } = require('./docs/swagger');
const errorMiddleware = require('./middleware/error.middleware');

const app = express();

// 🔥 Middleware FIRST
app.use(cors());
app.use(express.json());

// Swagger
app.get('/swagger.json', (req, res) => res.json(swaggerSpec));
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));

// Routes
app.use('/api/products', productsRoutes);

// Error handler (LAST)
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger available at http://localhost:${PORT}/swagger`);
});
