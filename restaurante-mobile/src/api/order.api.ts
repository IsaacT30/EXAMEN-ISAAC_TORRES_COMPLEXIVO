import { http } from "./http";
import type { Orders } from "../types/order";
import type { Paginated } from "../types/drf";

export async function listOrderssApi(): Promise<Paginated<Orders> | Orders[]> {
  const { data } = await http.get<Paginated<Orders> | Orders[]>("/api/orders/");
  return data;
}

export async function createOrdersApi(payload: Pick<Orders, "name"> & Partial<Orders>): Promise<Orders> {
  const { data } = await http.post<Orders>("/api/orders/", payload);
  return data;
}

export async function deleteOrdersApi(id: string): Promise<void> {
  await http.delete(`/api/orders/${id}/`);
}