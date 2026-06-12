const mongoose = require('mongoose');

// Define the Schema for Products
const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: [true, 'Product name is required'],
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
  },
  quantity: {
    type: Number,
    required: [true, 'Product quantity is required'],
  },
  category: {
    type: String,
    required: [true, 'Product category is required'],
  },
  supplier: {
    type: String,
    required: [true, 'Product supplier is required'],
  },
}, {
  // Automatically creates 'createdAt' and 'updatedAt' fields
  timestamps: true,
});

// Create the Product model using the schema
const Product = mongoose.model('Product', productSchema);

// Export the Product model so it can be used in other parts of the application
module.exports = Product;
