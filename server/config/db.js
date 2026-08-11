require('dotenv').config();
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting...");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("FULL ERROR:");
    console.log(error);
  }
};

module.exports = connectDB;