import Product from "../models/productModel.js";

// Create Product with Image Upload
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
      category,
      image: `/images/${req.file.filename}`,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get All Products
export const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};
