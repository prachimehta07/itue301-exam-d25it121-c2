const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const requestLogger = require("./middleware/requestLogger");
const authGuard = require("./middleware/authGuard");

const Customer = require("./models/Customer");
const Restaurant = require("./models/Restaurant");
const Order = require("./models/Order");

const app = express();

const PORT = process.env.PORT || 5000;

// Global middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Login
app.post("/api/v1/auth/login", async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    let customer = await Customer.findOne({ email });

    if (!customer) {
      customer = await Customer.create({
        name: "QuickBite Customer",
        email,
        phone: "0000000000",
        address: "Not provided",
      });
    }

    const token = `quickbite-demo-token:${customer._id}`;

    res.status(200).json({
      success: true,
      message: "Login successful",
      customer,
      token,
    });
  } catch (error) {
    next(error);
  }
});

// Get all restaurants
app.get("/api/v1/restaurants", async (req, res, next) => {
  try {
    const restaurants = await Restaurant.find();

    res.status(200).json({
      success: true,
      data: restaurants,
    });
  } catch (error) {
    next(error);
  }
});

// Create order
app.post("/api/v1/orders", authGuard, async (req, res, next) => {
  try {
    const {
      restaurantId,
      items,
      totalAmount,
    } = req.body;

    if (!restaurantId || !items || totalAmount === undefined) {
      return res.status(400).json({
        success: false,
        message: "restaurantId, items and totalAmount are required",
      });
    }

    const order = new Order({
      customerId: req.customerId,
      restaurantId,
      items,
      totalAmount,
    });

    const savedOrder = await order.save();

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: savedOrder,
    });
  } catch (error) {
    next(error);
  }
});

// Get logged-in customer's orders
app.get("/api/v1/orders", authGuard, async (req, res, next) => {
  try {
    const orders = await Order.find({
      customerId: req.customerId,
    })
      .populate("customerId", "name email")
      .populate("restaurantId", "name cuisine");

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
});

// Update order status
app.patch(
  "/api/v1/orders/:id/status",
  authGuard,
  async (req, res, next) => {
    try {
      const { status } = req.body;

      const validStatuses = [
        "pending",
        "preparing",
        "out-for-delivery",
        "delivered",
        "cancelled",
      ];

      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid order status",
        });
      }

      const order = await Order.findOne({
        _id: req.params.id,
        customerId: req.customerId,
      });

      if (!order) {
        return res.status(400).json({
          success: false,
          message: "Order not found",
        });
      }

      order.status = status;

      const updatedOrder = await order.save();

      res.status(200).json({
        success: true,
        message: "Order status updated",
        data: updatedOrder,
      });
    } catch (error) {
      next(error);
    }
  }
);

// Global error handler
app.use((error, req, res, next) => {
  console.error(error.message);

  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map(
      (item) => item.message
    );

    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: messages,
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  if (error.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "Email already exists",
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// Connect MongoDB and start server
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

startServer();