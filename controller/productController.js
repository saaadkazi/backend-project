const Product = require('../models/Product');

/**
 * Creates a new product in the database.
 * POST /api/products
 * Protected Route (Requires authentication)
 */
const createProduct = async (req, res) => {
  try {
    const { productName, description, price, quantity, category, supplier } = req.body;

    // Validate that all required fields are provided
    // Checking for undefined/null on numbers (price, quantity) to allow 0 as a valid value
    if (
      !productName ||
      !description ||
      price === undefined ||
      price === null ||
      quantity === undefined ||
      quantity === null ||
      !category ||
      !supplier
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: productName, description, price, quantity, category, supplier',
      });
    }

    // Create the new product
    const newProduct = await Product.create({
      productName,
      description,
      price,
      quantity,
      category,
      supplier,
    });

    // Return success response with 201 status and created product details
    return res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: newProduct,
    });
  } catch (error) {
    // Handle database and server errors
    console.error('Error in createProduct:', error);
    return res.status(500).json({
      success: false,
      message: 'Server Error. Failed to create product.',
      error: error.message,
    });
  }
};

/**
 * Retrieves all products from the database.
 * GET /api/products
 * Protected Route (Requires authentication)
 */
const getAllProducts = async (req, res) => {
  try {
    // Use the Product model to retrieve all documents from the MongoDB database
    const products = await Product.find();

    // Return a success response with a status code of 200 (OK)
    // Send success status, total number of products, and the array of products
    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    // Log the error to the server console for developers to debug
    console.error('Error in getAllProducts:', error);

    // Return a server error response with a status code of 500
    // and the specific error message required by the specifications
    return res.status(500).json({
      success: false,
      message: 'Server Error. Failed to fetch products.',
    });
  }
};

/**
 * Retrieves a single product by its ID.
 * GET /api/products/:id
 * Protected Route (Requires authentication)
 */
const getProductById = async (req, res) => {
  try {
    // Read the product ID from the request parameters
    const { id } = req.params;

    // Fetch the product from MongoDB by its ID using Product.findById
    const product = await Product.findById(id);

    // If no product is found (product is null), return a 404 Not Found response
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // If the product is found, return it with a 200 OK status
    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    // Log the error to the console for debugging
    console.error('Error in getProductById:', error);

    // If MongoDB throws a CastError (e.g. if the ID is not a valid 24-character hex string),
    // it means the product with this invalid format ID does not exist, so return a 404
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Return a 500 status code for generic server/database connection failures
    return res.status(500).json({
      success: false,
      message: 'Server Error. Failed to fetch product.',
    });
  }
};

/**
 * Updates an existing product in the database.
 * PUT /api/products/:id
 * Protected Route (Requires authentication)
 */
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Search for the product using Product.findById to see if it exists
    const product = await Product.findById(id);

    // If product is not found (null is returned), return 404 Not Found response
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Update the product document with request body content
    // { new: true } returns the updated document, { runValidators: true } ensures schema validation
    const updatedProduct = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    // Return the updated product details with a 200 OK response
    return res.status(200).json({
      success: true,
      data: updatedProduct,
    });
  } catch (error) {
    // Log the error in the console for debug purposes
    console.error('Error in updateProduct:', error);

    // Check if the error is due to an invalid MongoDB ObjectId (CastError)
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Return 500 status code for internal server errors
    return res.status(500).json({
      success: false,
      message: 'Server Error. Failed to update product.',
      error: error.message,
    });
  }
};

/**
 * Deletes a product from the database by ID.
 * DELETE /api/products/:id
 * Protected Route (Requires authentication)
 */
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the product by ID to verify it exists
    const product = await Product.findById(id);

    // If product is not found, return a 404 Not Found response
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Delete the product from the MongoDB database
    await Product.findByIdAndDelete(id);

    // Return a success response with 200 OK
    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    // Log the error to the console for debugging
    console.error('Error in deleteProduct:', error);

    // If the error is a CastError (invalid ObjectId format), return a 404
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Return a 500 status code for general database or server errors
    return res.status(500).json({
      success: false,
      message: 'Server Error. Failed to delete product.',
      error: error.message,
    });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};




