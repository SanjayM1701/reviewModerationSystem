import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://Sanjay:4oo9wHLh5MeVGzUl@ac-r5l4nu4-shard-00-00.xsfibzu.mongodb.net:27017,ac-r5l4nu4-shard-00-01.xsfibzu.mongodb.net:27017,ac-r5l4nu4-shard-00-02.xsfibzu.mongodb.net:27017/?ssl=true&replicaSet=atlas-nddvsy-shard-0&authSource=admin&appName=Cluster0", {
      dbName: "product",
    });
    console.log('Successfully Connect to DB');
  } catch (error: any) {
    console.error("Error Connecting to DB", error.message);
  }
};

export default connectDB;
