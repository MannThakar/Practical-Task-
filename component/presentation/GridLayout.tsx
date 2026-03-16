import { iProduct } from "@/interfaces";
import Card from "./Card";

interface Props {
  products: iProduct[];
}

export default function GridLayout({ products }: Props) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map((p) => (
        <Card key={p.id} product={p} />
      ))}
    </div>
  );
}
