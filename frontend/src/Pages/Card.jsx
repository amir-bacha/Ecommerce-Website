import { useState } from "react"
import {Check} from 'lucide-react'
import { useContext } from "react";
import { CartContext, CartProvider } from "../context/CartContext";
const Card = ({ product }) => {
    const [buttonClick,setButtonClick]=useState(false);
    const {addToCart}=useContext(CartContext);
    const HandleAddToCart=()=>{
        setButtonClick(true);
        addToCart(product)
        setTimeout(() => {
            setButtonClick(false);
        }, 5000);
        
    }
    return (
        <div className="min-h-[280px] w-[150px] sm:w-[300px] sm:h-[400px] bg-[#e1d8da] rounded flex flex-col items-center justify-center p-4">
            <h3 className="font-medium text-gray-800">{product.name}</h3>
            <div className="py-4 w-full flex justify-center">
                <img
                className="w-[200px] h-[200px] transition-all duration-500 ease-in-out hover:scale-110 object-cover"
                 src={product.image} alt="img" />
            </div>
            <p className="text-gray-700 mb-2">price :{product.price}</p>
            <p className="text-gray-700 mb-2">price :{product.description}</p>

            <button
             onClick={HandleAddToCart}
             className="border px-4 py-1.5 rounded hover:bg-white transition-all duration-300 ease-in-out hover:scale-110 ">
            {buttonClick ? <div className=" "><h3>{<Check className=" text-green-500 h-[20px] w-[20px]" />}Added</h3></div> 
            : <h3> Add to cart</h3>}
            </button>
        </div>
    )
}

export default Card