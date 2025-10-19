"use client"
import  Link  from 'next/link'
import React, { useContext } from 'react'
import { signOut, useSession } from "next-auth/react"
import { CartContext, CartContextType } from '@/context/CartContext'

// import { Image } from 'next/image';

export default function Navbar() {
     const context = useContext(CartContext) as CartContextType;
     if(!context)throw new Error("error")
     const { numberOfCartItems} = context;
  
  const { data: session, status } = useSession()
  console.log(session);
  console.log(status)

  function logout(){
    signOut({callbackUrl : "/login"});
    
  }


  return (
    <nav className='w-full bg-[#F8F9FA] '>
        <div className='container lg:w-[80%] w-full mx-auto flex py-5  justify-between items-center'>
           <div className='left'>
             <ul className='flex flex-col items-baseline px-4 md:px-0 md:flex-row gap-4 md:items-center  lg:flex'>
                <li className='cursor-pointer'><Link href="/"><h1><i className="fa-solid fa-cart-shopping text-[#4FA74F]"></i>Fresh Cart </h1></Link></li>
                <li className='text-[#323232] hover:text-[#000000]'><Link href="/">Home</Link></li>
                <li className='text-[#323232] hover:text-[#000000]'><Link href="/products">Products</Link></li>
                <li className='text-[#323232] hover:text-[#000000]'><Link href="/categories">Categories</Link></li>
                <li className='text-[#323232] hover:text-[#000000]'><Link href="/brands">Brands</Link></li>
                <li className='text-[#323232] hover:text-[#000000]'><Link href="/wishlist">Wish List</Link></li>
                {session &&
                <>
                
                <li className='text-[#323232] hover:text-[#000000]'><Link href="/cart">Cart</Link></li>
                
                </>
                 
                }
             
             </ul>
           </div>
           <div className='right'>
             <ul className='flex gap-2 items-center'>
              {!session? 
              <>
                <li><Link href="/register" className='text-[#323232] hover:text-[#000000]'>register</Link></li>
                <li><Link href="/login" className='text-[#323232] hover:text-[#000000]'>sign in</Link></li>
              </>
              : 
              <>
                {/* <li><i className='fab fa-facebook text-[#323232]'></i></li>
                <li><i className='fab fa-twitter text-[#323232]'></i></li>
                <li><i className='fab fa-instagram text-[#323232]'></i></li>
                <li><i className='fab fa-tiktok text-[#323232]'></i></li>
                <li><i className='fab fa-linkedin text-[#323232]'></i></li> */}
                <li><Link className='relative' href="/cart">
                <i className="fa-solid fa-cart-shopping text-gray-600 hover:text-[#323232] text-3xl"></i>
                {numberOfCartItems > 0 && <span className='absolute font-semibold text-white text-xs p-1 px-[7px] rounded-sm top-[-20px] right-[-5px] bg-[#4FA74F]'>
                  {numberOfCartItems}</span> }
    
                  </Link></li>
                <li><span onClick={logout} className='cursor-pointer text-[#323232] hover:text-[#000000]'>log out</span></li>
              </>
              }
             
             </ul>
           </div>
        </div>
    </nav>
  )
}
