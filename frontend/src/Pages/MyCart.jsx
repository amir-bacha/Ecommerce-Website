import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { Trash2 } from "lucide-react";
import axios from "axios";

const MyCart = () => {
  const [placeOrder,setPlaceOrder]=useState("");
  const { cartItems, setCartItems } = useContext(CartContext);
   console.log(cartItems)
    const total=cartItems.reduce((sum, product)=>{
    return sum+product.price;
  }, 0);
  console.log(cartItems)
  console.log(total);
  const SubmitHandler= async (e)=>{
    e.preventDefault();
    try {
      const response=await axios.post("http://localhost:3000/api/orders",{
       items:cartItems,
       totalAmount:total,
      },
      {
        withCredentials:true,
      }
    );
    console.log(response)
    if(response.status===200){
      setPlaceOrder(response.data.message);
    }
      console.log(response)
    } catch (error) {
      console.log(error.message)
      
    }
  }
  const toDelete = (id) => {
    console.log('delete')
    setCartItems((prevItems)=> prevItems.filter((item)=> item.id !==id));
  };

  if (cartItems.length === 0) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center">
        <h1 className="text-xl font-medium text-gray-500">
          Your Cart is Empty
        </h1>
      </div>
    );
  }
  return (
    <div className="w-full min-h-screen px-4 md:px-20 py-10">
      {cartItems.map((item, index) => (
        <div
          className="flex flex-col md:flex-row justify-between items-center w-full border-b border-gray-200 py-6 mb-4 gap-6"
          key={item.id ?? index}
        >
          {/* Product info */}
          <div className="w-full md:w-[55%] flex gap-6 items-center">
            <img
              className="w-[120px] h-[120px] md:w-[180px] md:h-[180px] object-cover rounded-lg shadow-sm"
              src={item.image}
              alt={item.description}
            />
            <div>
              <h1 className="font-semibold text-lg mb-1">
                {item.description}
              </h1>
              <p className="text-gray-600">Price: Rs {item.price}</p>
            </div>
          </div>

          {/* Delete action */}
          <div className="w-full md:w-[45%] flex justify-between md:justify-end items-center gap-4">
            <h1 className="text-sm text-gray-500">
              Remove this item from your cart?
            </h1>
            <button
              onClick={() => toDelete(item.id)}
              className="p-2 rounded-full text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors"
              aria-label="Delete item"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      ))}
      <div className="w-full h-auto py-5 flex justify-center items-center ">
          <h3 className="text-3xl ">total price : {total}</h3>
      </div>
       <div className="w-full h-auto py-5 flex justify-center items-center ">
          <h3 className="text-3xl text-green-800 ">{placeOrder}</h3>
      </div>
      <div className="w-full h-auto py-5 flex justify-center items-center ">
          <button
          type="submit"
          onClick={SubmitHandler}
           className="bg-[#177c70] px-3 py-2 text-white rounded transition-all duration-500 ease-in hover:scale-120">Order Now</button>
      </div>

    </div>
  );
};

export default MyCart;