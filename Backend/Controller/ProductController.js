const Product = require('../Models/ProductModel');
const fs = require('fs');

// 👉 Create product
const createProduct = async (req, res) => {
  try {
    console.log("Received:", req.body, req.file);
    const { name, category, description, price, countInStock } = req.body;
    const image = req.file?.path;

    // 🧠 Validate required fields
    if (!name || !image || !category || !description || !price || !countInStock) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const newProduct = await Product.create({
      name,
      image,
      category,
      description,
      price,
      countInStock
    });

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 👉 Get all products
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ Update product by ID
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // 🖼️ Handle new image if uploaded
    if (req.file?.path) {
      updates.image = req.file.path;
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updates, { new: true });

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🗑️ Delete product by ID
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 🔥 Optional: Delete image from server
    if (deletedProduct.image && fs.existsSync(deletedProduct.image)) {
      fs.unlinkSync(deletedProduct.image);
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Seaarch products by name
const searchProducts = async (req, res) => {
  const { q } = req.query;
  try {
    const results = await Product.find({
      name: { $regex: q, $options: 'i' }
    });
    res.status(200).json(results); // ✅ proper response
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  createProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
  searchProducts
};