import React, { useContext } from 'react'
import { IoCartOutline } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'
import { DataContext } from '../ContextApi/ContextApi';

const ProductCard = ({product}) => {

  const navigate = useNavigate();
  const {addToCart} = useContext(DataContext);

  return (
    <div className='border relative border-gray-100 rounded-2xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-all p-2 h-max'>
        <img className='bg-gray-100 aspect-square' src={product.images} alt="" onClick={()=>navigate(`/products/${product.id}`)}/>
        <h1 className='line-clamp-2 p-1 font-semibold'>{product.title}</h1>
        <p>${product.price}</p>
        <button onClick={()=>addToCart(product)} className='bg-red-500 px-3 py-2 md:text-lg text-sm rounded-md text-white w-full cursor-pointer flex gap-1 items-center justify-center font-semibold'><IoCartOutline className='w-6 h-6'/>Add to Cart</button>
    </div>
  )
}

export default ProductCard