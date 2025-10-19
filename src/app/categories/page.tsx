'use client'
import getAllCategoriesApi from '@/api/getAllCategoriesApi';
import React, { useEffect, useState } from 'react'
import MainLoading from '../loading';
import { CategoryType } from '@/Types/Category.type';
import Image from 'next/image';

export default  function Categories() {
const [categries , setCategories] = useState([])
const [isLoading , setIsLoading] = useState(true)
 useEffect(()=> {
    getAllCategories()
  },[])
  
  async function getAllCategories(){
try {
    const response = await getAllCategoriesApi();
    setCategories(response.data)
    setIsLoading(false);
    console.log(response);
} catch (error) {
  console.log(error)
}

  }



  return <>
  {isLoading? <MainLoading/>: 
   <div className="container w-[80%] mx-auto flex flex-wrap">
    {categries && categries.map((category :CategoryType) => <div key={category._id} className='w-full sm:w-full md:w-1/2 xl:w-1/3 px-6 mt-8'>
    <div className='flex flex-col border rounded-md items-center transition-shadow duration-700  hover:shadow-[0_0_10px_#4FA74F]'>
       <Image height={500} width={500} className='h-[350px] w-full object-cover' src={category.image} alt="categoryImg" />
       <div className='p-3'>
        <h1 className='text-[#198754] font-semibold'>{category.name}</h1>
       </div>
    </div>

    </div>)}

  </div>
  }
 
  </>
    
}
