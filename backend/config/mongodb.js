import mongoose from "mongoose";

const connectDB = async () => {
  try {
  
    mongoose.connection.on("connected", () => {
      console.log("Database Connected");
    });

    await mongoose.connect(`${process.env.MONGODB_URI}/Docare`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // const userSchema = new mongoose.Schema({name:String});
    // const user= mongoose.model("user" , userSchema);

    // await user.create({name:"test User"});
    

  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); 
  }
};

export default connectDB;
