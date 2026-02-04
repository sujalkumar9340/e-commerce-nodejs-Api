const expres = require("express");
const router = expres.Router();
const paymentController = require("../controllers/payment.controller");

/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: object
 *       required:
 *         - productid
 *         - userId
 *         - Amount
 *       properties:
 *         _id:
 *           type: string
 *         productid:
 *           type: string
 *         userId:
 *           type: string
 *         Amount:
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
 *   name: Payment
 *   description: Payment CRUD APIs
 */
/**
 * @swagger
 * /api/payment:
 *   post:
 *     summary: Create a new payment
 *     tags: [Payment]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment'
 *     responses:
 *       201:
 *         description: Payment created successfully
 *       400:
 *         description: Validation error
 */


router.post("/", paymentController.paymentController);

module.exports=router;