'use client'
import getAllBrandsApi from '@/api/getAllBrandsApi'
import React, { useEffect, useState } from 'react'
import MainLoading from '../loading'
import { BrandType } from '@/Types/Brand.type'
import Image from 'next/image'


export default  function Brands() {
const [brands , setBrands] = useState([])
const [isLoading , setIsLoading] = useState(true)
 useEffect(()=> {
    getAllBrands()
  },[])
  
  async function getAllBrands(){
try {
    const response = await getAllBrandsApi();
    setBrands(response.data)
    setIsLoading(false);
    console.log(response);
} catch (error) {
  console.log(error)
}

  }


  return <>
    {isLoading? <MainLoading/> : 
   <div className="container w-[85%] mx-auto flex flex-wrap mb-12">
      <h1 className='text-[#4FA74F] w-full text-4xl font-semibold text-center mt-10'>All Brands</h1>
      {brands && brands.map((brand : BrandType) => <div key={brand._id} className='w-full sm:w-full md:w-1/2 lg:w-1/3 xl:w-1/4 px-3 mt-8'>
      <div className='flex flex-col border rounded-md items-center transition-shadow duration-700  hover:shadow-[0_0_10px_#4FA74F]'>
       <Image width={500} height={500} className='w-full object-cover' src={brand.image} alt="categoryImg" />
       <div className='p-3'>
        <p className='font-semibold text-gray-600'>{brand.name}</p>
       </div>
    </div>

    </div>)}

  </div>
    }
 
  </>
  
}
