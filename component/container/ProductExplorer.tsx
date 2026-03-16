"use client";

import { useEffect, useState, useMemo } from "react";

import { getProducts } from "@/services";
import { iProduct } from "@/interfaces";
import SearchBar from "../presentation/SearchBar";
import Dropdown from "../presentation/Dropdown";
import GridLayout from "../presentation/GridLayout";
import { filterProducts } from "@/utils/filterProducts";
import { sortProducts } from "@/utils/sortProducts";
import SmartFilter from "../presentation/SmartFilter";

export default function ProductExplorer() {
  const [products, setProducts] = useState<iProduct[]>([]);
  const [search, setSearch] = useState("");
  const [smartFilter, setSmartFilter] = useState("");
  const [sort, setSort] = useState("");

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = filterProducts(products, search, smartFilter);
    result = sortProducts(result, sort);
    return result;
  }, [products, search, smartFilter, sort]);

  return (
    <>
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <SearchBar value={search} onChange={setSearch} />
        <SmartFilter value={smartFilter} onChange={setSmartFilter} />
        <Dropdown value={sort} onChange={setSort} />
      </div>
      <div className="p-4">
        <GridLayout products={filteredProducts} />
      </div>
    </>
  );
}
