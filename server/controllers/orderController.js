import Order from "../models/orderModel.js";

// POST /api/orders — place a new order
export const placeOrder = async (req, res) => {
  try {
    const { customer, items, totalAmount, paymentMethod, note } = req.body;

    // Basic validation
    if (!customer?.name || !customer?.phone || !customer?.address) {
      return res.status(400).json({ message: "Customer details are required" });
    }

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Order must have at least one item" });
    }

    const order = await Order.create({
      customer,
      items,
      totalAmount,
      paymentMethod: paymentMethod || "cod",
      note: note || "",
    });

    res.status(201).json({
      success: true,
      orderId: order._id,
      order,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET /api/orders — get all orders (admin)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/orders/:id — get single order
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PATCH /api/orders/:id/status — update order status (admin)
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
