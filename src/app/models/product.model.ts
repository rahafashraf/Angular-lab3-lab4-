export interface IProduct {
  id: number;
  name: string;
  price: number;
  quantity: number;
  categoryId: number;
  category?: string;
  releaseDate?: string;
  date: string;
}
