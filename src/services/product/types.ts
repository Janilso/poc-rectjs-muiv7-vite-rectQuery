type CategoryType = {
  id: number;
  name: string;
};

export type ProductResponse = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: CategoryType;
  images: string[];
};

export type PayloadProduto = {
  title: string;
  price: number;
  categoryId: number;
  imagens: string[];
};

export type PayloadDeleteProduto = {
  id: number;
  onSuccess: () => void;
};

export type UseBuscarProdutos = {
  refreshData?: boolean;
};
