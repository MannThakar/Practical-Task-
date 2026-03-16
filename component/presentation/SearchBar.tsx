import { iSearchBar } from "@/interfaces";

export default function SearchBar({ value, onChange }: iSearchBar) {
  return (
    <input
      placeholder="Search Products"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
