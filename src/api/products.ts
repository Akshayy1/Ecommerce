import axios from 'axios';

/**
 * API service — calls the Platzi Fake Store API directly.
 */

const BASE = 'https://api.escuelajs.co/api/v1';

export interface Category {
  id: number | string;
  name: string;
  image: string;
}

export interface Product {
  id: number | string;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: Category;
  quantity?: number; // for cart
}

interface FetchProductsParams {
  categoryIds?: string[];
  sort?: string;
}

async function apiFetch<T>(path: string): Promise<T> {
  try {
    const res = await axios.get<T>(BASE + path);
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(`API error ${error.response.status}: ${error.response.statusText}`);
    }
    throw error;
  }
}

export async function fetchCategories(): Promise<Category[]> {
  return apiFetch<Category[]>('/categories');
}

export async function fetchProducts({ categoryIds = [], sort }: FetchProductsParams = {}): Promise<Product[]> {
  let products: Product[] = [];

  if (categoryIds.length > 0) {
    const requests = categoryIds.map(id => apiFetch<Product[]>(`/products?categoryId=${id}`));
    const results = await Promise.all(requests);
    const map = new Map<string | number, Product>();
    results.flat().forEach(p => map.set(p.id, p));
    products = Array.from(map.values());
  } else {
    products = await apiFetch<Product[]>('/products');
  }

  if (sort) {
    if (sort === 'price-asc') products.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') products.sort((a, b) => b.price - a.price);
    else if (sort === 'name-asc') products.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === 'name-desc') products.sort((a, b) => b.title.localeCompare(a.title));
  }

  return products;
}

export async function fetchProductById(id: string | number): Promise<Product> {
  return apiFetch<Product>(`/products/${id}`);
}
