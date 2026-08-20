import { useState } from "react";
import axios from 'axios'
const Sign = () => {
   const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
   });
   const [responseMessage,setResponseMessage]=useState('');
   const handleChange=(e)=>{
     const {name,value}=e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
   }
   const HandleSubmit= async (e)=>{
    e.preventDefault();
    try {
        const response= await axios.post("http://localhost:3000/api/users/register",formData,{
            withCredentials:true
        })
        setResponseMessage(response.data.message);
    } catch (error) {
        console.log("error",error);
    }
   }
  return (
    <div className="flex justify-center items-center min-h-screen p-6 bg-gray-100">
      <div className="w-full max-w-sm bg-[#82a5ae] rounded-lg shadow-lg overflow-hidden">
         <div className="flex justify-center items-center py-6">
            
          <h1 className="  text-white text-green-500">{responseMessage}</h1>
        </div>
        <div className="flex justify-center items-center py-6">
          <h1 className="text-xl font-semibold text-white">Sign in and Shop now</h1>
        </div>

        <form className="px-10 pb-10 space-y-4"
         onSubmit={HandleSubmit}
        >
          <input
            className="w-full p-2 rounded outline-none border border-black"
            value={formData.name}
            onChange={handleChange}
            type="text"
            name="name"
            placeholder="Name"
            required
          />
          <input
            className="w-full p-2 rounded outline-none border border-black"
            type="email"
            value={formData.email}
            onChange={handleChange}
            name="email"
            placeholder="Email"
            required
          />
          <input
            className="w-full p-2 rounded outline-none border border-black"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            required
          />
          <button
            type="submit"
            className="w-full py-2 mt-2 bg-white text-[#82a5ae] font-medium rounded hover:bg-gray-100 transition"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Sign;