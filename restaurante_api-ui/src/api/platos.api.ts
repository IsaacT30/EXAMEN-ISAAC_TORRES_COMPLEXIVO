import { http } from "./http";

export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Plato = {
  id: number;
  categoria: number;
  categoria_nombre?: string;
  nombre: string;
  precio: number;
  codigo: string;
  descripcion?: string;
  creado_en?: string;
};

export async function listplatosPublicApi() {
  const { data } = await http.get<Paginated<Plato>>("/api/platos/");
  return data;
}

export async function listplatosAdminApi() {
  const { data } = await http.get<Paginated<Plato>>("/api/platos/");
  return data;
}

export async function createPlatoApi(payload: Omit<Plato, "id">) {
  const { data } = await http.post<Plato>("/api/platos/", payload);
  return data;
}

export async function updatePlatoApi(id: number, payload: Partial<Plato>) {
  const { data } = await http.put<Plato>(`/api/platos/${id}/`, payload);
  return data;
}

export async function deletePlatoApi(id: number) {
  await http.delete(`/api/platos/${id}/`);
}