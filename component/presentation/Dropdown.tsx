import { iDropDown } from "@/interfaces";

export default function Dropdown({ value, onChange }: iDropDown) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Sort</option>
      <option value="priceLow">Price Low → High</option>
      <option value="priceHigh">Price High → Low</option>
      <option value="title">Title A → Z</option>
    </select>
  );
}
