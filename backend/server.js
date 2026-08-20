const express=require('express');
const mongoose=require('mongoose');
const cookieParser=require("cookie-parser");
const AuthRoute=require('./Routes/authRoute');
const OrderRoute=require('./Routes/orderRoute');
const app=express();
require('dotenv').config();
const cors=require('cors');

app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend's exact URL
    credentials: true, // needed if you're sending cookies/auth headers
  })
);
 mongoose.connect("mongodb://localhost:27017/ABcollection").then(()=>{
    console.log("Mongodb connection successfully");
 })
app.use("/api/users",AuthRoute);
app.use("/api/orders",OrderRoute)
app.listen(3000,()=>{
    console.log("Server is running at port 3000");
});
