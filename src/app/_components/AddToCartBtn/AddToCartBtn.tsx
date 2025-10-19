'use client'
import AddToCartApi from '@/CartActions/addToCart'
import { Button } from '@/components/ui/button'
import { CartContext, CartContextType } from '@/context/CartContext';
import React, { useContext } from 'react'
import { toast } from 'sonner';


export default function AddToCartBtn( {productId} : {productId : string}) {

   const context = useContext(CartContext) as CartContextType;
   if(!context)throw new Error("error")
   const {setNumberOfCartItems , numberOfCartItems} = context;

 async function checkAddBtn(productId : string){
  const response = await AddToCartApi(productId);
  console.log(response)
  if(response.status == "success"){
     toast.success("product added successfully", { duration : 3000 , position : "top-right"})
     setNumberOfCartItems(numberOfCartItems + 1)
  }
  else{
     toast.error("can't add product", { duration : 3000 , position : "top-right"})
  }
 }

  return (
   <Button  onClick={() => checkAddBtn(productId)} className='cursor-pointer w-full bg-green-600 hover:bg-[#1FC512]'>Add To Cart</Button>
  )
}
