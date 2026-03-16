import { iSmartFilter } from "@/interfaces";

export default function SmartFilter({ value, onChange }: iSmartFilter) {
  return (
    <div className="w-full mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Smart Filter
      </label>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. cheap products, electronics under 200"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 
        focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent
        transition"
      />

      <p className="text-xs text-gray-500 mt-1">
        {`Try: "cheap products", "electronics under 50", "jewelery under 200"`}
      </p>
    </div>
  );
}
