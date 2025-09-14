import axios from "axios";
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const DataContext = createContext(null);

export const DataProvider = ({children})=>{
    const [data, setData] = useState();
    const [cartItem, setCartItem] = useState([])

    const addToCart = (product)=>{
        const itemInCart = cartItem.find((item) => item.id === product.id);
        if(itemInCart){
            // Increase quantity of existing item in cart
            const updatedCart = cartItem.map((item)=> item.id === product.id ? {...item, quantity: item.quantity + 1} : item);
            setCartItem(updatedCart);
            toast.success('Product quantity is increased!');
        }
        else{
            // Add new item with quantity 
            setCartItem([...cartItem, {...product, quantity: 1}]);
            toast.success('Product is added to Cart!');
        }
        console.log(cartItem);
    }

    const updateQuantity = (productId, action)=>{
       setCartItem(cartItem.map((item)=>{
            if(item.id === productId){
                let newUnit = item.quantity;
                if(action === 'increase'){
                    newUnit += 1;
                    toast.success('Product quantity is increased!');
                }
                else if(action === 'decrease'){
                    newUnit -= 1;
                    toast.success('Product quantity is decreased!');
                }
                return newUnit > 0 ? {...item, quantity: newUnit} : null
            }
            return item;
        }).filter((item)=> item !== null))  // remove item with quantity 0
    }

    const deleteItem = (productId)=>{
        setCartItem(cartItem.filter((item)=> item.id !== productId));
        toast.success('Product is removed from Cart!');
    }

    const fetchAllProducts = async()=>{
        try {
            const res = await axios.get('https://dummyjson.com/products?limit=100')
            console.log(res);
            const productsData = res.data.products;
            setData(productsData);
        } catch (error) {
            console.log(error)
        }
    }

    const getUniqueCategory = (data, property) =>{
        let newVal = data?.map((currElem)=>{
            return currElem[property]
        })
        newVal = ['All',...new Set(newVal)];
        return newVal;
    }

    const categoryOnlyData = getUniqueCategory(data, "category");

    const brandOnlyData = getUniqueCategory(data, "brand");

    return <DataContext.Provider 
        value={{data, setData, fetchAllProducts, categoryOnlyData, brandOnlyData, setCartItem, cartItem, addToCart, updateQuantity, deleteItem}}
    >
        {children}
    </DataContext.Provider>
}