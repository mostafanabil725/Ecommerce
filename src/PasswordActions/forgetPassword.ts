import { forgetPasswordSchemaType } from "@/Schema/ForgetPassword.schema";


export default async function forgetPasswordApi(formValues : forgetPasswordSchemaType) {
const response = await fetch("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords" ,{
    method : "POST",
    body : JSON.stringify({email : formValues}),
})
 const payload = await response.json();
 return payload
}
