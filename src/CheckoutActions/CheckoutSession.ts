'use server'

import { checkoutSchemaType } from "@/Schema/Checkout.shcema";
import getMyToken from "@/utilities/getMyToken"

export default async function CheckoutSessionApi(
     cartId:string ,
     url = process.env.NEXT_URL,
     formValues:checkoutSchemaType) {
  
  const token = await getMyToken();
  if(!token){
    throw new Error('Login first')
  }
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,{
  method : "POST",
  headers :{
    token : token,
    "Content-Type" : "application/json"
  },
  body : JSON.stringify({shippingAddress : formValues})
  })
  const payload = await response.json();
  return payload
}
