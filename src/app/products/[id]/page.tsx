import getSingleProductApi from '@/api/getSingleProductApi';
import AddToCartBtn from '@/app/_components/AddToCartBtn/AddToCartBtn';
import AddToWishlistBtn from '@/app/_components/AddToWishlistBtn/AddToWishlistBtn';
import Image from 'next/image';
import React from 'react'

export default async function ProductDetails({ params } : {params : Promise<{id : string}>}) {
    const { id } = await params;
    
   
   const { data }= await getSingleProductApi(id);
  return (
    <div className='container mx-auto w-[80%] flex mt-6 gap-2'>
        <div className="img w-2/6">
         <Image width={500} height={500} className='w-full' src={data.imageCover} alt="test" />
        </div>
        <div className='flex flex-col justify-center w-4/6  gap-2 '>
            <h2 className='font-semibold text-3xl line-clamp-1'>{data.title}</h2>
            <p className=''>{data.description}</p>
            <p className='text-green-900 font-semibold'>{data.category.name}</p>
            <div className='flex justify-between w-full mt-4'>
                <span>{data.price} EGP</span>
                <span><i className="fa-solid fa-star text-[#DAA520]"></i>{data.ratingsAverage}</span>
            </div>
            <div className='flex justify-between w-full items-center'>
                <div className='mx-auto w-[70%]'>
                    <AddToCartBtn productId={data.id} /> 
                </div>
              
            <AddToWishlistBtn productId={data.id} />
            {/* <i className="fa-solid fa-heart text-3xl text-[#1F513B]"></i> */}
            </div>
        </div>
     
    </div>
  )
}
