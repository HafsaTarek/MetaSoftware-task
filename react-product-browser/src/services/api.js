import axios from 'axios';
const URL ="https://fakestoreapi.com/products"

export const getProducts = async () => {
  const response = await axios.get(URL);
  return response.data;
}