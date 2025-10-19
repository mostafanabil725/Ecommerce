

export default async function getAllBrandsApi() {
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/brands");
  const data  = await response.json();
  return data;
  
    
}

