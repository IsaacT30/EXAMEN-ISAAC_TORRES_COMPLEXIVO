import { useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet, Switch } from "react-native";
import { Picker } from "@react-native-picker/picker";

import { listcategoriasApi } from "../api/categorias.api";
import { listOrderssApi } from "../api/order.api";
import { listorder_itemsApi, createorder_itemApi, deleteorder_itemApi } from "../api/order_items.api";

import type { Categoria } from "../types/categoria";
import type { Orders } from "../types/order";
import type { order_item } from "../types/order_items";
import { toArray } from "../types/drf";

import RadioGroup from "../components/RadioGroup";
import CheckboxRow from "../components/CheckboxRow";

function orderLabel(st: Orders): string {
  return st.name;
}

function parseOptionalNumber(input: string): { value?: number; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) return { value: undefined };
  const parsed = Number(trimmed);
  if (Number.isNaN(parsed)) return { error: "Cost debe ser numérico" };
  return { value: parsed };
}

type Priority = "normal" | "urgente";

export default function order_itemScreen() {
  const [services, setServices] = useState<order_item[]>([]);
  const [categorias, setcategorias] = useState<Categoria[]>([]);
  const [orders, setOrderss] = useState<Orders[]>([]);

  const [selectedCategoriaId, setSelectedCategoriaId] = useState<number | null>(null);
  const [selectedOrdersId, setSelectedOrdersId] = useState<string>("");

  const [notes, setNotes] = useState("");
  const [costInput, setCostInput] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [payNow, setPayNow] = useState<boolean>(false);
  const [priority, setPriority] = useState<Priority>("normal");
  const [includeInspection, setIncludeInspection] = useState<boolean>(false);

  const categoriaById = useMemo(() => {
    const map = new Map<number, Categoria>();
    categorias.forEach((v) => map.set(v.id, v));
    return map;
  }, [categorias]);

  const orderById = useMemo(() => {
    const map = new Map<string, Orders>();
    orders.forEach((s) => map.set(s.id, s));
    return map;
  }, [orders]);

  const loadAll = async (): Promise<void> => {
    try {
      setErrorMessage("");

      const [servicesData, categoriasData, ordersData] = await Promise.all([
        listorder_itemsApi(),
        listcategoriasApi(),
        listOrderssApi(),
      ]);

      const servicesList = toArray(servicesData);
      const categoriasList = toArray(categoriasData);
      const orderList = toArray(ordersData);

      setServices(servicesList);
      setcategorias(categoriasList);
      setOrderss(orderList);

      if (selectedCategoriaId === null && categoriasList.length) setSelectedCategoriaId(categoriasList[0].id);
      if (!selectedOrdersId && orderList.length) setSelectedOrdersId(orderList[0].id);
    } catch {
      setErrorMessage("No se pudo cargar info. ¿Token? ¿baseURL? ¿backend encendido?");
    }
  };

  useEffect(() => { loadAll(); }, []);

  const createService = async (): Promise<void> => {
    try {
      setErrorMessage("");

      if (selectedCategoriaId === null) return setErrorMessage("Seleccione un categoria");
      if (!selectedOrdersId) return setErrorMessage("Seleccione un order");

      const trimmedNotes = notes.trim() ? notes.trim() : undefined;
      const { value: parsedCost, error } = parseOptionalNumber(costInput);
      if (error) return setErrorMessage(error);

      const created = await createorder_itemApi({
        plato_id: selectedCategoriaId,
        order_id: selectedOrdersId,
        notes: trimmedNotes,
        cost: parsedCost,
      });

      setServices((prev) => [created, ...prev]);
      setNotes("");
      setCostInput("");
      setPayNow(false);
      setPriority("normal");
      setIncludeInspection(false);
    } catch {
      setErrorMessage("No se pudo crear order_items");
    }
  };

  const removeService = async (id: string): Promise<void> => {
    try {
      setErrorMessage("");
      await deleteorder_itemApi(id);
      setServices((prev) => prev.filter((s) => s.id !== id));
    } catch {
      setErrorMessage("No se pudo eliminar order_items");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>order_item</Text>
      {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

      <Text style={styles.label}>Categoria (nombre)</Text>
      <View style={styles.pickerWrap}>
        <Picker
          selectedValue={selectedCategoriaId ?? ""}
          onValueChange={(value) => setSelectedCategoriaId(Number(value))}
          dropdownIconColor="#58a6ff"
          style={styles.picker}
        >
          { categorias.map((v) => (
            <Picker.Item key={v.id} label={v.nombre} value={v.id} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Orders</Text>
      <View style={styles.pickerWrap}>
        <Picker
          selectedValue={selectedOrdersId}
          onValueChange={(value) => setSelectedOrdersId(String(value))}
          dropdownIconColor="#58a6ff"
          style={styles.picker}
        >
          { orders.map((st) => (
            <Picker.Item key={st.id} label={ orderLabel(st)} value={st.id} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Notas (opcional)</Text>
      <TextInput
        placeholder="Notas"
        placeholderTextColor="#8b949e"
        value={notes}
        onChangeText={setNotes}
        style={styles.input}
      />

      <Text style={styles.label}>Costo (opcional)</Text>
      <TextInput
        placeholder="40"
        placeholderTextColor="#8b949e"
        value={costInput}
        onChangeText={setCostInput}
        keyboardType="numeric"
        style={styles.input}
      />

      <Text style={styles.label}>Pago inmediato (Switch)</Text>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <Text style={{ color: "#c9d1d9" }}>{payNow ? "Sí" : "No"}</Text>
        <Switch value={payNow} onValueChange={setPayNow} />
      </View>

      <RadioGroup<Priority>
        label="Prioridad (Radio options)"
        value={priority}
        onChange={setPriority}
        options={[
          { label: "Normal", value: "normal" },
          { label: "Urgente", value: "urgente" },
        ]}
      />

      <CheckboxRow
        label="Incluye inspección general (Checkbox)"
        checked={includeInspection}
        onChange={setIncludeInspection}
      />

      <Pressable onPress={createService} style={[styles.btn, { marginBottom: 12 }]}>
        <Text style={styles.btnText}>Crear (sin enviar fecha)</Text>
      </Pressable>

      <Pressable onPress={loadAll} style={[styles.btn, { marginBottom: 12 }]}>
        <Text style={styles.btnText}>Refrescar</Text>
      </Pressable>

      <FlatList
        data={services}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const v = categoriaById.get(item.plato_id);
          const st = orderById.get(item.order_id);

          const line1 = v ? v.nombre : `plato_id: ${item.plato_id}`;
          const line2 = st ? st.name : `order_id: ${item.order_id}`;

          const extras: string[] = [];
          if (item.cost !== undefined) extras.push(`Costo: ${item.cost}`);
          if (item.notes) extras.push(`Notas: ${item.notes}`);
          if (item.date) extras.push(`Fecha: ${item.date}`);

          return (
            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <Text style={styles.rowText} numberOfLines={1}>{line1}</Text>
                <Text style={styles.rowSub} numberOfLines={1}>{line2}</Text>
                {extras.map((t, idx) => (
                  <Text key={idx} style={styles.rowSub} numberOfLines={1}>{t}</Text>
                ))}
              </View>

              <Pressable onPress={() => removeService(item.id)}>
                <Text style={styles.del}>Eliminar</Text>
              </Pressable>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117", padding: 16 },
  title: { color: "#58a6ff", fontSize: 22, fontWeight: "800", marginBottom: 10 },
  error: { color: "#ff7b72", marginBottom: 10 },
  label: { color: "#8b949e", marginBottom: 6, marginTop: 6 },

  pickerWrap: {
    backgroundColor: "#161b22",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#30363d",
    marginBottom: 10,
    overflow: "hidden",
  },
  picker: { color: "#c9d1d9" },

  input: {
    backgroundColor: "#161b22",
    color: "#c9d1d9",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#30363d",
  },

  btn: { backgroundColor: "#21262d", borderColor: "#58a6ff", borderWidth: 1, padding: 12, borderRadius: 8 },
  btnText: { color: "#58a6ff", textAlign: "center", fontWeight: "700" },

  row: {
    backgroundColor: "#161b22",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#30363d",
  },
  rowText: { color: "#c9d1d9", fontWeight: "800" },
  rowSub: { color: "#8b949e", marginTop: 2 },
  del: { color: "#ff7b72", fontWeight: "800" },
});