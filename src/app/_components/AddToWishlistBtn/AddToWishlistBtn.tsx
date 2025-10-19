'use client'


import AddToWishlistApi from '@/WishListActions/addProductToWishlist';
import React, { useState } from 'react'
import { toast } from 'sonner';

export default function AddToWishlistBtn( {productId} : {productId : string}) {
   const [liked , setLiked] = useState(false);
  

   function toggleLike(){
      setLiked(!liked);
   }
   

 async function AddToWishlist(productId : string){ 
  const response = await AddToWishlistApi(productId);
  console.log(response)
  if(response.status == "success"){
     toast.success("product added successfully to wishlist", { duration : 3000 , position : "top-right"})
     
  }
  else{
     toast.error("can't add product", { duration : 3000 , position : "top-right"})
  }
 }
return(
    <i onClick={()=>
       {AddToWishlist(productId);
       toggleLike();
        }} className={`fa-solid fa-heart text-3xl cursor-pointer ${liked && "text-[#FF0000]"}`}></i>
)

}