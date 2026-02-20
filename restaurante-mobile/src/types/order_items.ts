export type order_item = {
  id: string;
  plato_id: number;       // Postgres
  order_id: string;     // Mongo
  date?: string;
  notes?: string;
  cost?: number;
};