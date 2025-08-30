const express = require('express');
const app = express();
const cors = require('cors');
const path = require("path");
const dotenv = require('dotenv').config();
const connectDB = require('./config/db')
const PORT  = process.env.PORT || 3000;
connectDB()
app.use(cors())
app.use(express.json());

const fs = require('fs');
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/products' , require('./Routes/ProductsRoutes'))
app.use('/api/auth', require('./Routes/UserRoutes')); // ✅ Auth routes added


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


