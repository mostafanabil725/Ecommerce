

export default async function getAllSubCategoriesApi() {
const response = await fetch('https://ecommerce.routemisr.com/api/v1/subcategories');
const payload = await response.json();
return payload
}
