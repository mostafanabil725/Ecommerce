'use server'
import getMyToken from '@/utilities/getMyToken'


export default async function getUserWishlistApi() {
  const token = await getMyToken();
  if(!token){
    throw new Error("please login")
  }
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist" ,{
    headers : {
        token : token,
        "Content-Type" : "application/json"
    }
  })
  const payload = await response.json();
  return payload
}
