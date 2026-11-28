import mongoose from "mongoose";
const MONGO_URL =
  process.env.MONGO_URL || "mongodb://localhost:27017/freelancing-platform";
async function connectToDB() {
  try {
    const MONGO_URL =
      process.env.MONGO_URL || "mongodb://localhost:27017/freelancing-platform";
    await mongoose.connectToDB(MONGO_URL);
    console.log("databased connect successfully");
  } catch (err) {
    console.log("some error occured while connecting to db");
    console.log("Error: ", err.message);
  }
}
export default connectToDB;
