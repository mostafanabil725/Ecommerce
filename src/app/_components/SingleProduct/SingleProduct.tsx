

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import React from 'react'
import { ProductType } from './../../../Types/Products.types';
import AddToCartBtn from '../AddToCartBtn/AddToCartBtn'
import AddToWishlistBtn from '../AddToWishlistBtn/AddToWishlistBtn';
import Image from 'next/image';

export default function SingleProduct( { product } : {product : ProductType} )  {
  return (
 <div className='w-full sm:w-full md:w-1/2 lg:w-1/3 xl:w-1/4 py-10' >
<div className='p-2'>
 
      <Card className='p-2 border-none rounded-sm shadow-none transition-shadow duration-700  hover:shadow-[0_0_10px_#4FA74F]'>
        <Link href={`/products/${product.id}`}>
      <CardHeader className=' mb-1'>
       <CardTitle><Image width={500} height={500} src={product.imageCover} alt="" /></CardTitle>
      
    </CardHeader>
  <CardContent className=''>
    <p className='text-[#4FA74F]'>{product.category.name}</p>
    <p className='font-semibold text-lg line-clamp-1'>{product.slug}</p>

     <div className='flex justify-between'>
           <div><p>{product.price} EGP</p></div>
           <div><p><i className="fa-solid fa-star text-[#DAA520]"></i>{product.ratingsAverage}</p></div>
       </div>
  </CardContent>
  </Link>
  <div className='w-[90%] flex justify-end '>
  <AddToWishlistBtn productId={product.id} />
    </div>
  <AddToCartBtn productId={product.id} />
     
      
     
   </Card>
 
</div>
  </div>
  )
}
