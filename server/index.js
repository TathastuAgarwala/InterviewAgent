import express from "express"
import dotenv from "dotenv"
import ConnectDb from "./config/ConnectDb.js"
const app=express()
dotenv.config()
app.get("/",(req,res)=>{
    return res.json({message:"Server is running"})
})
const PORT=process.env.PORT||6000

app.listen(PORT,()=>{
    console.log(`Server in running ${PORT} on`)
    ConnectDb()
})