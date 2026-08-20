const {createOrder,UserAnalytics}=require('../Controllers/orderController');
const authMiddleware=require('../Middleware/authMiddleware');
const express=require('express');
const router=express.Router();
router.post("/",authMiddleware,createOrder);
router.get('/analytics',authMiddleware,UserAnalytics)

module.exports =router