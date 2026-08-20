import { useState } from "react";
import { createContext } from "react";
export const  CartContext=createContext();
export function CartProvider({children}){
     const [cartItems,setCartItems]=useState([]);
    
    const addToCart=(product)=>{
    setCartItems((prev)=>[...prev, product])
    }
    return (
        <CartContext.Provider
         value={{
                cartItems,
                setCartItems,
                addToCart
            }}
        >
           {children}
        </CartContext.Provider>
    )
}

