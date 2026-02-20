import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Categoria, listcategoriasApi, createCategoriaApi, updateCategoriaApi, deleteCategoriaApi } from "../api/categorias.api";

export default function AdmincategoriasPage() {
  const [items, setItems] = useState<Categoria[]>([]);
  const [nombre, setnombre] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listcategoriasApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar categorias. ¿Login? ¿Token admin?");
    }
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!nombre.trim()) return setError("nombre requerido");

      if (editId) await updateCategoriaApi(editId, nombre.trim());
      else await createCategoriaApi(nombre.trim());

      setnombre("");
      setEditId(null);
      await load();
    } catch {
      setError("No se pudo guardar categoria. ¿Token admin?");
    }
  };

  const startEdit = (item: Categoria) => {
    setEditId(item.id);
    setnombre(item.nombre);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteCategoriaApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar categoria. ¿Registros asociados? ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin categorias (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
          <TextField label="nombre" value={nombre} onChange={(e) => setnombre(e.target.value)} fullWidth />
          <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
          <Button variant="outlined" onClick={() => { setnombre(""); setEditId(null); }}>Limpiar</Button>
          <Button variant="outlined" onClick={load}>Refrescar</Button>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>nombre</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.nombre}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(item)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(item.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}