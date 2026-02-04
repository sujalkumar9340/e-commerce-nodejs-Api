const express = require("express");
const cors = require("cors");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger/swagger");
 
const userRoutes = require("./routes/user.routes");
const productRoute=require("./routes/products.route")
const paymetroute = require("./routes/Payment.routs")
const app = express();

app.use(cors());
app.use(express.json());

// Swagger docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/product",productRoute)
app.use("/api/payment",paymetroute)

// Health check
app.get("/", (req, res) => {
  res.send({ message: "🚀 API is running..." });
});

module.exports = app;
