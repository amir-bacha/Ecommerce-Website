const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        cartItems: [
            {
                id: {
                    type: Number,
                    required: true,
                },
                name: {
                    type: String,
                    required: true,
                },
                image: {
                    type: String,
                    required: true,
                },
                price: {
                    type: Number,
                    required: true,
                },
                description: {
                    type: String,
                    required: true,
                }
            }
        ],
        totalAmount: {
            type: Number,
            required: true,
        },
    },
    {
        timestamps: true,   
    }
);

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;