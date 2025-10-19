'use server'
import getMyToken from "@/utilities/getMyToken"


export default async function updateItemQuantityApi(id:string , count : string) {
    const token = await getMyToken();
    if(!token){
        throw new Error('Not Authorized')
    }

 const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}` ,
    {
        method : "PUT" ,
        headers : {
            token : token,
            "Content-Type" : "application/json"
        } ,
         body : JSON.stringify({ count : count })
    }
    
 )
 const payload = await response.json();
 return payload
}
