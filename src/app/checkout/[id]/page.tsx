"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useParams } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { checkoutSchema, checkoutSchemaType } from '@/Schema/Checkout.shcema'
import CheckoutSessionApi from '@/CheckoutActions/CheckoutSession'



export default function Checkout() {
const { id } : {id :string} = useParams()
console.log(id)
 const form = useForm<checkoutSchemaType>({
  defaultValues : {
    details : "",
    phone : "",
    city : ""
  } ,
   resolver : zodResolver(checkoutSchema)
 })

 async function handleCheckout(values : checkoutSchemaType){
 const response = await CheckoutSessionApi( id, "" ,values);
 console.log(response)
 if(response.status === "success"){
  window.location.href = response.session.url
 }

 }

 
  return <>
  
    
    <div className='container mx-auto w-[65%] flex flex-col gap-6 mt-20'>
      <h1 className='font-semibold'>Checkout</h1>
      <Form {...form} >
        <form className='flex flex-col gap-4' onSubmit={form.handleSubmit(handleCheckout)} >
    <FormField
    control={form.control}
    name="details"
    render={({field}) => (
      <FormItem>
        <FormLabel>Details :</FormLabel>
        <FormControl>
          { <Input type='text' {...field}/>}
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
      <FormField
    control={form.control}
    name="phone"
    render={({field}) => (
      <FormItem>
        <FormLabel>Phone :</FormLabel>
        <FormControl>
          { <Input type='tel' {...field}/>}
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
        <FormField
    control={form.control}
    name="city"
    render={({field}) => (
      <FormItem>
        <FormLabel>City :</FormLabel>
        <FormControl>
          { <Input type='text' {...field}/>}
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
 <div className='flex justify-between'>
 <Button className='text-xl  mx-auto w-[12%] p-6 cursor-pointer '>Pay Now</Button>
 </div>


        </form>

</Form>
    </div>
   </>
}