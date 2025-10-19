'use client'
import getUserWishlistApi from '@/WishListActions/getLoggedUserWishlist'
import React, { useEffect, useState } from 'react'
import AddToCartBtn from '../_components/AddToCartBtn/AddToCartBtn';
import removeFromWishlistApi from '@/WishListActions/removeFromWishlist';
import { toast } from 'sonner';
import MainLoading from '../loading';
import { WishlistProductType } from '@/Types/WishlistProduct.type';
import Image from 'next/image';

export default function WishList() {
  const [products , setProducts] = useState([]);
  const [isLoading , setIsLoading] = useState(true);

 async function getUserWishlist(){
  const response = await getUserWishlistApi();
  if(response.status === "success"){
    console.log(response)
    setIsLoading(false)
    setProducts(response.data)
  }
  
 }
 async function removeFromWishlist(id : string){
  setIsLoading(true);
  const response = await removeFromWishlistApi(id);
  if(response.status === "success"){
    
   toast.success('item removed successfully' , {position : "top-right" , duration:3000})
   getUserWishlist();
   
  }
  setIsLoading(false);
  
 }

 useEffect(()=>{
  getUserWishlist();
 },[])

  return <>
  {isLoading ? <MainLoading /> : 
      <div className='bg-[#F8F9FA] w-[85%] mx-auto flex flex-col mt-16 py-10 px-10 gap-1'>
         <div>
          <h1 className='font-semibold my-8'> My Wish List</h1>
        {products?.length !== 0 && products.map((product :WishlistProductType)=> 
        <div key={product.id} className=' flex my-1 border-b py-3 w-[98%] mx-auto'>
             <div className="img w-1/6"><Image alt='test' height={500} width={500} className='w-full'
             src={product.imageCover}/>
             </div>
             <div className="flex flex-col gap-1 items-start justify-center p-3">
              <h2 className='text-xl font-semibold'>{product.title}</h2>
              <span className='font-semibold text-[#198754]'>{product.price} EGP</span>
              <span onClick={() => removeFromWishlist(product.id)} className='text-red-600 cursor-pointer'><i className="fa-solid fa-trash"></i>remove</span>
             </div>
             <div className="ml-auto flex items-center gap-3">
               <AddToCartBtn productId={product.id} />

             </div>
          </div>
                 )}
       </div>

  </div>
  }

  </>

}
