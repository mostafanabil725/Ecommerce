

import React from 'react'
import { Input } from "@/components/ui/input"

import getAllProductsApi from '@/api/getAllProductsApi';
import SingleProduct from '../_components/SingleProduct/SingleProduct';
import { ProductType } from '@/Types/Products.types';

export default async function Products() {

const data = await getAllProductsApi();
 

  return <>
  <div className='container w-[80%] mx-auto flex flex-wrap '>
   <Input placeholder='Search....' className='w-[80%] mx-auto mt-12 mb-20 ' />

  {data?.map((product : ProductType) => 
  <SingleProduct key={product.id} product={product} />

  )}
  </div>

  
  
  </>
    
  
}
