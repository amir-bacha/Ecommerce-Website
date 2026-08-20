const User= require('../Models/User');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');
// Sign up 
const SignUp=async (req,res)=>{

    try {
        const {name,email,password}=req.body;
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                message:"User already exists"
            });
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser=await User.create({
            name,
            email,
            password:hashedPassword
        });
        res.status(201).json({
            message:"User registered successfully",
        })
    } catch (error) {
        res.status(500).json({
            message:"Server error",
            error:error.message,
        })
        
    }
};


// Login 

const Login= async (req,res)=>{
    try {
        const {email,password}=req.body;
    const user= await User.findOne({email});
    if(!user){
        return res.status(401).json({message:"in valid email"});
    };

    const isMatch= await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(401).json({message:"Invalid password"});
    }

    // Creating token 
    const token=await jwt.sign(
        {userId:user.id,name:user.name},
        process.env.JWT_SECRET,
        {expiresIn:"1h"}
    );
    res.cookie("token",token,{
        httpOnly:true,
        sameSite:"none",
        secure:true,
    }),
    res.status(200).json({message:"User logged successfully",token});
    } catch (error) {
        res.status(500).json({
            message:"Server error"
        })
    }
};

module.exports={
    SignUp,
    Login
};