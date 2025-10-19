"use client"
import getUserCartApi from '@/CartActions/getUserCart'
import { Button } from '@/components/ui/button'
import React, { useContext, useEffect, useState } from 'react'
import MainLoading from '../loading'
import clearCartApi from '@/CartActions/clearCart'
import { toast } from 'sonner'
import { CartContext, CartContextType } from '@/context/CartContext'
import { CartProductType } from '@/Types/Cart.type'
import removeFromCartApi from '@/CartActions/removeFromCart'
import updateItemQuantityApi from '@/CartActions/updateItemQuantity'
import Link from 'next/link'
import Image from 'next/image'


export default function Cart() {
 const {numberOfCartItems  , setNumberOfCartItems}  = useContext(CartContext) as CartContextType;
 const [products , setProducts]  = useState([])
 const [isLoading , setIsLoading] = useState(true);
 const [cartPrice , setCartPrice] = useState(0);
 const [buttonDisable , setButtonDisable] = useState(false);
 const [updateLoading , setUpdateLoading] = useState(false);
 const [cartId , setCartId] = useState("");

 
 


  useEffect(()=> {
    getUserCart()
  },[])
  
 async function getUserCart(){
try {
    const response = await getUserCartApi();
  // if(response.message === 'success'){
      setCartId(response.cartId)
      setProducts(response.data.products)
      setCartPrice(response.data.totalCartPrice)
      setIsLoading(false);
      console.log(response);
    

} catch (error) {
  console.log(error)
}

  }
  async function clearCart(){
    setIsLoading(true)
    const response = await clearCartApi()
    console.log(response)
    getUserCart()
    setIsLoading(false);

    if(response.message === 'success'){
      toast.success("Cart Cleared Successfully" , {position :"top-right" , duration : 2000})
      setProducts([]);
      setNumberOfCartItems(0);
      
      
    }
  }
     async function removeFromCart(id : string){
      setIsLoading(true);
     const response = await removeFromCartApi(id)
     console.log(response);
      setIsLoading(false);
     if(response.status == "success"){
        toast.success("item removed successfully", {duration : 3000 , position:"top-right"})
        setProducts(response.data.products);
        getUserCart();
         let sum = 0;
         response.data.products.forEach((product : CartProductType)=> {
           sum += product.count;
         })
         setNumberOfCartItems(sum)
         
         
     }
     else{
      toast.error("can't remove item", {duration : 3000 , position:"top-right"})
     }
      
      }
  
     async function updateItemQuantity(id:string , count :string , sign : string) {
        setButtonDisable(true);
        setUpdateLoading(true);
        const response = await updateItemQuantityApi(id , count);
        console.log(response)
        if(response.status === "success"){
           setProducts(response.data.products);
           getUserCart();
           
          
           if(sign === '+'){
             setNumberOfCartItems(numberOfCartItems + 1)
           }
           else if(sign === '-'){
             setNumberOfCartItems(numberOfCartItems - 1)
           }
           
          
           
        }
        setButtonDisable(false);
        setUpdateLoading(false);
        
  
  
     }

  return <>
  {isLoading? <MainLoading /> :
  
    <div className='bg-[#F8F9FA] w-[85%] mx-auto flex flex-col mt-32 py-10 px-10 gap-1'>
    <div className='flex justify-between items-center'>
     <h1 className='font-semibold'>Cart Shop</h1>
     <Link href={`/checkout/${cartId}`}>
     <Button className='text-white cursor-pointer bg-blue-600 hover:bg-[#0B5ED7] text-xl p-4 py-6'>check out</Button>
     </Link>
     
    </div>
   <div className='flex justify-between my-6 items-center'>
     <h4 className='text-xl font-semibold'>total price: <span className='text-[#22DB14] text-2xl'>{cartPrice}</span></h4>
     <h4 className='text-xl font-semibold'>total number of items: <span className='text-[#22DB14] text-2xl' >{numberOfCartItems}</span></h4>
    </div>
       <div>
        {products?.length !== 0 && products.map((product : CartProductType)=> 
        <div key={product._id} className=' flex my-1 border-b py-3'>
             <div className="img w-1/6"><Image width={500} height={500} alt='test' className='w-full'
             src={product.product.imageCover}/>
             </div>
             <div className="flex flex-col gap-1 items-start justify-center p-3">
              <h2 className='text-xl font-semibold'>{product.product.title}</h2>
              <span className='font-semibold'>{product.price} EGP</span>
              <span onClick={() => removeFromCart(product.product._id)} className='text-red-600 cursor-pointer'><i className="fa-solid fa-trash"></i>remove</span>
             </div>
             <div className="ml-auto flex items-center gap-3">
              <Button disabled = {buttonDisable} onClick={() => updateItemQuantity(product.product._id , String(product.count - 1), '-') } className='border-green-500 text-sm cursor-pointer' variant={'outline'}>-</Button>
               {updateLoading ? <i className="text-gray-500 fa-solid fa-spinner fa-spin"></i> : <span>{product.count}</span>}
              <Button disabled = {buttonDisable} onClick={() => updateItemQuantity(product.product._id , String(product.count + 1) , '+') } className='border-green-500 text-sm cursor-pointer' variant={'outline'}>+</Button>

             </div>
          </div>
                 )}
       </div>
    <Button onClick={() => clearCart() } className='mx-auto mt-3 cursor-pointer border-green-500 text-xl px-4 py-6' variant='outline'>Clear Your Cart</Button>

  </div>
  }

  
  </>

}
