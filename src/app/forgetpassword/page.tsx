"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl,FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'

import { forgetPasswordSchema, forgetPasswordSchemaType } from '@/Schema/ForgetPassword.schema'
import forgetPasswordApi from '@/PasswordActions/forgetPassword'
import { toast } from 'sonner'




export default function ForgetPassword() {


 const router = useRouter();
 const form = useForm<forgetPasswordSchemaType>({
  defaultValues : {
    email : ""
  } ,
   resolver : zodResolver(forgetPasswordSchema)
 })

 async function handleForgetPassword(values : forgetPasswordSchemaType){
 const response = await forgetPasswordApi(values);
 console.log(response)
 if(response.statusMsg === "success"){
  router.push("/verifycode")
 }
 else{
  toast.error(response.message , {position : 'top-right' , duration : 3000})
 }


 }

 
  return <>
  
    
    <div className='container mx-auto w-[65%] flex flex-col gap-6 mt-20'>
      <h1 className='font-semibold'>Enter your email for verification</h1>
      <Form {...form} >
        <form className='flex flex-col gap-4' onSubmit={form.handleSubmit(handleForgetPassword)} >
    <FormField
    control={form.control}
    name="email"
    render={({field}) => (
      <FormItem>
        <FormLabel>Email :</FormLabel>
        <FormControl>
          { <Input type='email' {...field}/>}
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
 
 <div className='flex justify-between'>
 <Button className='text-xl  ml-auto w-[12%] p-6 cursor-pointer '>Verify</Button>
 </div>


        </form>

</Form>
    </div>
   </>
}
  

