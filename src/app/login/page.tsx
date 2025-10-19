"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { loginSchema, loginSchemaType } from '@/Schema/Login.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { signIn } from "next-auth/react"



export default function Login() {
 const form = useForm<loginSchemaType>({
  defaultValues : {
    email : "",
    password : ""
  } ,
  resolver : zodResolver(loginSchema)
 })

 async function handleLogin(values : loginSchemaType){
 
 const response = await signIn("credentials" , {
    email : values.email,
    password : values.password,
    redirect : false,
    callbackUrl : "/"
  });
  console.log(response)
  if(response?.ok){
    toast.success("you logged in successfully",{position : "top-right", duration: 3000})
    window.location.href = "/"
  }
  else{
    toast.error(response?.error ,{position : "top-right", duration: 3000})
  }


  // try {
  //    const response = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin" , values)
  //    console.log(response)
  //    if(response.data.message == "success"){
  //     toast.success("you logged in successfully",{position : "top-right", duration: 3000})
  //     router.push("/")
  //    }
  // } catch (error : any) {
  //   toast.error(error.response.data.message ,{position : "top-right", duration: 3000})
  // }
 }

 
  return <>
  
    
    <div className='container mx-auto w-[65%] flex flex-col gap-6 mt-20'>
      <h1 className='font-semibold'>Login Now</h1>
      <Form {...form} >
        <form className='flex flex-col gap-4' onSubmit={form.handleSubmit(handleLogin)} >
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
      <FormField
    control={form.control}
    name="password"
    render={({field}) => (
      <FormItem>
        <FormLabel>Password :</FormLabel>
        <FormControl>
          { <Input type='password' {...field}/>}
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
 <div className='flex justify-between'>
 <Link className='text-xl font-semibold hover:text-[#3FA43F] cursor-pointer' href={"/forgetpassword"}>Forgot Your Password?</Link>
 <Button className='text-2xl font-light ml-auto w-[12%] p-6 cursor-pointer bg-[#4FA74F] hover:bg-[#3FA43F]'>Login</Button>
 </div>


        </form>

</Form>
    </div>
   </>
}
