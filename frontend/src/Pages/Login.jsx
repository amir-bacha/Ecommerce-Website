import axios from 'axios'
import { useState } from 'react';
const Login = () => {
  const [formData,setFormData]=useState({
    email:"",
    password:"",
  })

   const handleChange=(e)=>{
     const {name,value}=e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
   }
   const SubmitHandler= async (e)=>{
    e.preventDefault();
    try {
      const response= await axios.post("http://localhost:3000/api/users/login",formData,{
      withCredentials:true
    })
    console.log(response)
    console.log(response.data.message);
    } catch (error) {
      console.log(" Request Error ",error)
    }
  
   }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm space-y-4"
      onSubmit={SubmitHandler}
      >
        <h1 className="text-xl font-semibold text-center">Login</h1>

        <input
          className="w-full p-2 border rounded outline-none"
          onChange={handleChange}
          type="email"
          name="email"
          value={formData.email}
          placeholder="Email"
          required
        />
        <input
          className="w-full p-2 border rounded outline-none"
          onChange={handleChange}
          type="password"
          name="password"
          value={formData.password}
          placeholder="Password"
          required
        />

        <button
          type="submit"
          className="w-full py-2 bg-[#82a5ae] text-white rounded hover:opacity-90 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;