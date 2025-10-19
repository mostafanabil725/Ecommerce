"use server"
import getMyToken from "@/utilities/getMyToken";



export default async function removeFromCartApi(id:string) {
    const token = await getMyToken();
     if(!token){
    throw new Error("Not Authorized")
    
 }
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}` , 
    {
    method : "DELETE",
    headers : {
        token : token,
        "Content-Type" : "application/json"
    }
  });
  const payload = await response.json();
  return payload
}
