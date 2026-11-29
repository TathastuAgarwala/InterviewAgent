import mongoose from "mongoose"
import dotenv from "dotenv" 
dotenv.config()
const ConnectDb=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Mongoose Connected")
    }
    catch(error)
    {
        console.log(`Error is ${error}`)
    }
}
export default ConnectDb
