import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataContext } from '../ContextApi/ContextApi';

const ProductListView = ({product}) => {
    const navigate = useNavigate();
    const {addToCart} = useContext(DataContext);
  return (
    <div className='space-y-4 mt-2 rounded-md'>
        <div className='bg-gray-100 flex gap-7 items-center p-2 rounded-md'>
            <img className='md:h-60 md:w-60 h-30 w-30 rounded-md cursor-pointer' onClick={()=>navigate(`/products/${product.id}`)} src={product.images} alt="" />
            <div className='space-y-2'>
                <h1 className='font-bold text-xl line-clamp-3 hover:text-red-400 md:w-full w-[220px]'>{product.title}</h1>
                <p className='flex items-center md:text-xl text-lg'><span className='text-2xl'>${product.price}</span>({(product.discountPercentage).toFixed(0)}% off)</p>
                <p>FREE Delivery Fri, 18 Apr <br />
                Or Fastest Delivery Tommorow, 17 Apr</p>
                <button onClick={()=>addToCart(product) }className='bg-red-500 text-white px-3 py-2 rounded-md'>Add to Cart</button>
            </div>
        </div>
    </div>
  )
}

export default ProductListView