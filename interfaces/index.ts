export interface iProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export interface Props {
  product: iProduct;
}

export interface iSearchBar {
  value: string;
  onChange: (v: string) => void;
}

export interface iDropDown {
  value: string;
  onChange: (v: string) => void;
}

export interface iSmartFilter {
  value: string;
  onChange: (value: string) => void;
}
