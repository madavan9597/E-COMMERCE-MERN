import mongoose from "mongoose";

const connectDB = async () => {

  try {

    const connect = await mongoose.connect("mongodb://madavan123:madavan95978@ac-4ikmjxt-shard-00-00.t75gvpx.mongodb.net:27017,ac-4ikmjxt-shard-00-01.t75gvpx.mongodb.net:27017,ac-4ikmjxt-shard-00-02.t75gvpx.mongodb.net:27017/?ssl=true&replicaSet=atlas-ywsp7t-shard-0&authSource=admin&retryWrites=true&w=majority&appName=cllutch");

    console.log(`MongoDB is connected`);
  } 
  catch (err) {

    console.log(`Error message: ${err.message}`);

    process.exit(1);
  }
  
};

export default connectDB;