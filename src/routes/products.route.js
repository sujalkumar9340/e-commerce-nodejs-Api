// 
const express = require("express");
const router = express.Router();
const productController = require("../controllers/Product.controller");

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - product_type
 *         - Rate
 *       properties:
 *         _id:
 *           type: string
 *         name:
 *           type: string
 *         product_type:
 *           type: string
 *         Rate:
 *           type: number
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * tags:
 *   name: Product
 *   description: Product CRUD APIs
 */

/**
 * @swagger
 * /api/product:
 *   post:
 *     summary: Create a new product
 *     tags: [Product]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       201:
 *         description: Product created successfully
 *       400:
 *         description: Validation error
 */

router.post("/", productController.product);

module.exports = router;
