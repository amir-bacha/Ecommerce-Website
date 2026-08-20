const Order=require('../Models/Order');
const mongoose=require('mongoose');
const createOrder= async (req,res)=>{
    try {
        const {items,totalAmount}=req.body;
        // if the cart is empty
        if(!items || items.length===0){
            return res.status(400).json({message:"Your cart is empty"});
        }
        
        const order=await Order.create({
            user:req.user.userId,
            items,
            totalAmount,
        });
        res.status(200).json({message:"Your order was placed successfully"});
    } catch (error) {
        res.status(500).json({
            message:"Failed to place order Order ",
            error:error.message,
        })
    }
}


const UserAnalytics = async (req, res) => {
    try {
        const result = await Order.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.userId)
                }
            },
            {
                $group: {
                    _id: "$user",
                    totalOrder: { $sum: 1 },        // counts orders, BEFORE unwind
                    totalSpent: { $sum: "$totalAmount" },
                    products: { $push: "$items" }    // array of arrays: one items-array per order
                }
            },
            {
                $project: {
                    _id: 0,
                    totalOrder: 1,
                    totalSpent: 1,
                    products: 1
                }
            }
        ]);

        res.json(result[0] || { totalOrder: 0, totalSpent: 0, products: [] });
    } catch (error) {
        res.status(500).json({
            message: "server error",
            error: error.message,
        });
    }
};
module.exports={createOrder , UserAnalytics };