'use server'
import getMyToken from "@/utilities/getMyToken"


export default async function clearCartApi() {
 const token = await getMyToken();
 if(!token){
    throw new Error('Not Authorized')
 }
 const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart" ,{
    method : 'DELETE',
    headers : {
        token : token,
        "Content-Type" : "application/json"
    }
 }
 )
 const payload = await response.json();
 return payload
}
