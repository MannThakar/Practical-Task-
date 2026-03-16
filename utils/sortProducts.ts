import { iProduct } from "@/interfaces";

export const sortProducts = (products: iProduct[], sort: string) => {
  const sorted = [...products];

  if (sort === "priceLow") {
    sorted.sort((a, b) => a.price - b.price);
  }

  if (sort === "priceHigh") {
    sorted.sort((a, b) => b.price - a.price);
  }

  if (sort === "title") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  }

  return sorted;
};
