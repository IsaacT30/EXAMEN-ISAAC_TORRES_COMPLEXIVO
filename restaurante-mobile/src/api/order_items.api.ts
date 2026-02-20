import { http } from "./http";
import type { order_item } from "../types/order_items";
import type { Paginated } from "../types/drf";

export type order_itemCreatePayload = {
  plato_id: number;
  order_id: string;
  notes?: string;
  cost?: number;
};

export async function listorder_itemsApi(): Promise<Paginated<order_item> | order_item[]> {
  const { data } = await http.get<Paginated<order_item> | order_item[]>("/api/order_items/");
  return data;
}

export async function createorder_itemApi(payload: order_itemCreatePayload): Promise<order_item> {
  const { data } = await http.post<order_item>("/api/order_items/", payload);
  return data;
}

export async function deleteorder_itemApi(id: string): Promise<void> {
  await http.delete(`/api/order_items/${id}/`);
}