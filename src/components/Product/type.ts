export type ProductPros = {
  image: string;
  title: string;
  description: string;
  price: number;
  category: string;
  id: number;
  onDelete?: (id: number) => void;
};
