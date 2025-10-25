// This is our database connection manager. It establishes and maintains our link
// to MongoDB, where we store all our chat data. Think of it as setting up a secure
// pipeline to our data vault where everything is stored.
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB successfully 👍");
  } catch (error) {
    console.log("Error connecting to MongoDB: ", error.message);
    process.exit(1); // Exit with failure
  }
};

export default connectDB;