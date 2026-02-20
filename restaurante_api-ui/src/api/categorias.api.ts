import { http } from "./http";

export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Categoria = { id: number; nombre: string };

export async function listcategoriasApi() {
  const { data } = await http.get<Paginated<Categoria>>("/api/categorias/");
  return data;
}

export async function createCategoriaApi(nombre: string) {
  const { data } = await http.post<Categoria>("/api/categorias/", { nombre });
  return data;
}

export async function updateCategoriaApi(id: number, nombre: string) {
  const { data } = await http.put<Categoria>(`/api/categorias/${id}/`, { nombre });
  return data;
}

export async function deleteCategoriaApi(id: number) {
  await http.delete(`/api/categorias/${id}/`);
}