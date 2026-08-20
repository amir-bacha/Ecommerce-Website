import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Navbar from "./Pages/Navbar";
import Card from "./Pages/Card";
import Footer from "./Pages/Footer";
import { CartProvider } from "./context/CartContext";
import MyCart from "./Pages/MyCart";
import Sign from "./Pages/Sign";
import Login from "./Pages/Login";
import Analytics from "./Pages/Analytics";

const App=()=>{
  return (
    <>
    <BrowserRouter >
    <CartProvider >
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<MyCart />} />
        <Route path="/sign" element={<Sign />} />
        <Route path="/login" element={<Login />} />
        <Route path="/analytics" element={<Analytics />} />

      </Routes>
       
        <Footer />
      </CartProvider>
    </BrowserRouter>
    </>
  )
}
export default App;