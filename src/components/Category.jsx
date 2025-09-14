import React, { useContext } from 'react'
import { DataContext } from '../ContextApi/ContextApi'
import { useNavigate } from 'react-router-dom';

const Category = () => {
    const {categoryOnlyData} = useContext(DataContext);
    const navigate = useNavigate();
    console.log(categoryOnlyData);

  return (
    <div className='bg-[#101829]'>
        <div className='max-w-7xl mx-auto flex gap-4 flex-wrap items-center justify-center md:justify-around py-6 px-4'>
            {
                categoryOnlyData.slice(1,5).map((item,index)=>(
                    <div key={index} className='flex flex-col'>
                        <button onClick={()=>navigate(`/category/${item}`)} className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 md:py-3 md:px-6 rounded-lg transition duration-300 uppercase">{item}</button>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default Category