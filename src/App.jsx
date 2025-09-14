import React, { useContext, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import axios from "axios";
import Footer from "./components/Footer";
import SingleProduct from "./pages/SingleProduct";
import CategoryProduct from "./pages/CategoryProduct";
import { DataContext } from "./ContextApi/ContextApi";
import ProtectedRoutes from "./components/ProtectedRoutes";

const App = () => {
  const [location, setLocation] = useState();
  const [openDropDown, setOpenDropDown] = useState(false);

  const { cartItem, setCartItem } = useContext(DataContext);

  const getLocation = async () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      // console.log(latitude, longitude);

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

      try {
        const location = await axios.get(url);
        // console.log(location);
        const exactLocation = location.data.address;
        setOpenDropDown(false);
        setLocation(exactLocation);
      } catch (error) {
        console.log(error);
      }
    });
  };

  useEffect(() => {
    getLocation();
  }, []);

  // Load cart from local storage on initial reander

  useEffect(() => {
    const storageCart = localStorage.getItem('cartItem');
    if(storageCart){
      setCartItem(JSON.parse(storageCart));
    }
  }, []);

  // save cart to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('cartItem', JSON.stringify(cartItem));
  }, [cartItem]);

  return (
    <>
      <Navbar
        location={location}
        openDropDown={openDropDown}
        setOpenDropDown={setOpenDropDown}
        getLocation={getLocation}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<SingleProduct />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/cart"
          element={<ProtectedRoutes><Cart location={location} getLocation={getLocation} /> </ProtectedRoutes>}
        />
        <Route path="/category/:category" element={<CategoryProduct />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
