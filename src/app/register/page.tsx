"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl,  FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { registerSchema, registerSchemaType } from '@/Schema/Register.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import axios, { AxiosError } from 'axios'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'



export default function Register() {
 const router = useRouter();
 const form = useForm<registerSchemaType>({
  defaultValues : {
    name : "",
    email : "",
    password : "",
    rePassword : "",
    phone : ""
  } ,
  resolver : zodResolver(registerSchema)
 })

 async function handleRegister(values : registerSchemaType){

  try {
     const response = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup" , values)
     console.log(response)
     if(response.data.message == "success"){
      toast.success("you registered successfully",{position : "top-right", duration: 3000})
      router.push("/login")
     }
  } catch (error : unknown) {
    if(error instanceof AxiosError){
     toast.error(error?.response?.data.message ,{position : "top-right", duration: 3000})
    }
    
  }
 }

 
  return <>
  
    
    <div className='container mx-auto w-[65%] flex flex-col gap-6 mt-20'>
      <h1 className='font-semibold'>Register Now</h1>
      <Form {...form} >
        <form className='flex flex-col gap-4' onSubmit={form.handleSubmit(handleRegister)} >
  <FormField
    control={form.control}
    name="name"
    render={({field}) => (
      <FormItem>
        <FormLabel>Name :</FormLabel>
        <FormControl>
          { <Input {...field} />}
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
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
        <FormField
    control={form.control}
    name="rePassword"
    render={({field}) => (
      <FormItem>
        <FormLabel>Re-enter your password :</FormLabel>
        <FormControl>
          { <Input type='password' {...field}/>}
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
        <FormLabel>Phone number :</FormLabel>
        <FormControl>
          { <Input type='tel' {...field}/>}
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
<Button className='text-2xl font-light ml-auto w-[12%] p-6 cursor-pointer bg-[#4FA74F] hover:bg-[#3FA43F]'>Register</Button>

        </form>

</Form>
    </div>
   </>
}

