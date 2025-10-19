

export default async function getAllProductsApi() {
   const response = await fetch("https://ecommerce.routemisr.com/api/v1/products");
   const { data } = await response.json();
//    console.log(data);
   return data;
}
