import mongoose from "mongoose";

const URI = "mongodb://sameer:sameer123@ac-lbnr3g1-shard-00-00.u1siopi.mongodb.net:27017,ac-lbnr3g1-shard-00-01.u1siopi.mongodb.net:27017,ac-lbnr3g1-shard-00-02.u1siopi.mongodb.net:27017/?ssl=true&replicaSet=atlas-dwod29-shard-0&authSource=admin&appName=Cluster0";

const connectDB = async () => {
  try {
    await mongoose.connect(URI);
    console.log("✅ Database connection successful");
  } catch (error) {
    console.log("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;