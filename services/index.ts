import { BASE_URL } from "@/utils/constant";
import axios from "axios";

const API_URL = `${BASE_URL}/products`;

export const getProducts = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};
