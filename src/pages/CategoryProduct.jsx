import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Loading from '../assets/Loading4.webm'
import { ChevronLeft } from 'lucide-react';
import ProductListView from '../components/ProductListView';

const CategoryProduct = () => {

    const [searchData, setSearchData] = useState([]);

    const params = useParams();
    const category = params.category
    const navigate = useNavigate();

    const getFilterData = async()=>{
        try {
            const res = await axios.get(`https://dummyjson.com/products/category/${category}`)
            const data = res.data.products;
            setSearchData(data);
            console.log(searchData);

        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        getFilterData();
        window.scrollTo(0,0);
    },[])

  return (
    <div>
        {
            searchData.length > 0
            ?
            <div className='max-w-6xl mx-auto mt-10 mb-10 px-4'>
                <button onClick={()=>navigate('/')} className='bg-gray-800 text-white mb-5 px-3 py-2 rounded-md cursor-pointer flex gap-1 items-center'><ChevronLeft/>Back</button>
                {
                    searchData?.map((product, index)=>(
                        <ProductListView product={product} key={index} />
                    ))
                }
            </div>
            :
            <div className='flex items-center justify-center h-[400px]'>
                <video muted autoPlay loop>
                    <source src={Loading} type='video/webm'/>
                </video>
            </div>
        }
    </div>
  )
}

export default CategoryProduct