import { iProduct } from "@/interfaces";

export const filterProducts = (
  products: iProduct[],
  search: string,
  smart: string,
) => {
  let result = [...products];

  // -------------------------
  // Normal search
  // -------------------------
  if (search) {
    const term = search.toLowerCase();

    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term),
    );
  }

  // -------------------------
  // Smart filter parsing
  // -------------------------
  if (smart) {
    const query = smart.toLowerCase();

    // Detect price condition (under 50)
    const priceMatch = query.match(/under\s*(\d+)/);

    if (priceMatch) {
      const price = Number(priceMatch[1]);

      result = result.filter((p) => p.price <= price);
    }

    // Cheap products
    if (query.includes("cheap")) {
      result = result.filter((p) => p.price < 50);
    }

    // Category filters
    if (query.includes("electronics")) {
      result = result.filter((p) =>
        p.category.toLowerCase().includes("electronics"),
      );
    }

    if (query.includes("jewelery")) {
      result = result.filter((p) =>
        p.category.toLowerCase().includes("jewelery"),
      );
    }

    if (query.includes("men")) {
      result = result.filter((p) => p.category.toLowerCase().includes("men"));
    }

    if (query.includes("women")) {
      result = result.filter((p) => p.category.toLowerCase().includes("women"));
    }
  }

  return result;
};
