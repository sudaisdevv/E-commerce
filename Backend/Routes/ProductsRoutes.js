const express = require("express");
const multer = require("multer");
const path = require("path");
const router = express.Router();
const {searchProducts, createProduct, getAllProducts, updateProduct, deleteProduct } = require('../Controller/ProductController');


// Set up Multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });


// Route to create a form entry with image upload

router.post("/add", upload.single('image'), createProduct);
router.get("/", getAllProducts);
router.put("/:id", upload.single('image'), updateProduct);
router.delete("/:id", deleteProduct);

router.get('/search', searchProducts)

module.exports = router;