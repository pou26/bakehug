import express from "express";
import { adminLogin, protectAdmin } from "../middleware/adminAuth.js";
import Order from "../models/orderModel.js";
import Review from "../models/reviewModel.js";
import Product from "../models/productModel.js";

const router = express.Router();

// POST /api/admin/login
router.post("/login", adminLogin);

// GET /api/admin/stats — dashboard overview
router.get("/stats", protectAdmin, async (req, res) => {
  try {
    const [
      totalOrders,
      pendingOrders,
      deliveredOrders,
      totalReviews,
      pendingReviews,
      totalProducts,
      allOrders,
    ] = await Promise.all([
      Order.countDocuments(),
      Order.countDocuments({ status: "pending" }),
      Order.countDocuments({ status: "delivered" }),
      Review.countDocuments({ isApproved: true }),
      Review.countDocuments({ isApproved: false }),
      Product.countDocuments(),
      Order.find({ status: { $ne: "cancelled" } }).select("totalAmount"),
    ]);

    const totalRevenue = allOrders.reduce(
      (sum, o) => sum + (o.totalAmount || 0),
      0
    );

    res.json({
      totalOrders,
      pendingOrders,
      deliveredOrders,
      totalReviews,
      pendingReviews,
      totalProducts,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
