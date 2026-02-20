import { http } from "./http";
import type { Paginated } from "../types/drf";
import type { Categoria } from "../types/categoria";

export async function listcategoriasApi(): Promise<Paginated<Categoria> | Categoria[]> {
  const { data } = await http.get<Paginated<Categoria> | Categoria[]>("/api/categorias/");
  return data;
}