import { Props } from "@/interfaces";
import Image from "next/image";

export default function Card({ product }: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300 flex flex-col">
      <div className="flex items-center justify-center h-48 mb-4">
        <Image
          src={product.image}
          width={160}
          height={160}
          alt={product.title}
          className="object-contain h-full w-auto"
        />
      </div>

      <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">
        {product.title}
      </h3>

      <span className="text-xs text-gray-500 capitalize mb-3">
        {product.category}
      </span>

      <div className="mt-auto flex items-center justify-between">
        <p className="text-lg font-bold text-green-600">${product.price}</p>

        <button className="text-xs bg-black text-white px-3 py-1.5 rounded-md hover:bg-gray-800 transition">
          View
        </button>
      </div>
    </div>
  );
}
