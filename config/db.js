const mongoose = require('mongoose');
const dns = require('dns');

// Configure Node.js to use public DNS servers to resolve MongoDB SRV records
// (Prevents querySrv ECONNREFUSED error common in local Windows environments)
dns.setServers(['1.1.1.1', '8.8.8.8']);

/**
 * Establishes a connection to MongoDB using Mongoose.
 * Read the connection string from process.env.MONGO_URL.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(`MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit the process with failure if connection fails
  }
};

module.exports = connectDB;
