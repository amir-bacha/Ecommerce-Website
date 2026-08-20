const express=require('express');
const router=express.Router();
const AuthMiddleware=require('../Middleware/authMiddleware');
const {SignUp,Login }=require('../Controllers/authControllers');
router.post('/register',SignUp);
router.post('/login',Login);

module.exports=router

