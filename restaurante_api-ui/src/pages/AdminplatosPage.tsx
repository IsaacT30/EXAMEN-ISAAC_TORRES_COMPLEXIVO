import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControl, InputLabel, Select, MenuItem
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Categoria, listcategoriasApi } from "../api/categorias.api";
import { type Plato, listplatosAdminApi, createPlatoApi, updatePlatoApi, deletePlatoApi } from "../api/platos.api";

export default function AdminplatosPage() {
  const [items, setItems] = useState<Plato[]>([]);
  const [categorias, setcategorias] = useState<Categoria[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [categoria, setCategoria] = useState<number>(0);
  const [nombre, setnombre] = useState("");
  const [precio, setprecio] = useState(2020);
  const [codigo, setcodigo] = useState("");
  const [descripcion, setdescripcion] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listplatosAdminApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar platos. ¿Login? ¿Token admin?");
    }
  };

  const loadcategorias = async () => {
    try {
      const data = await listcategoriasApi();
      setcategorias(data.results);
      if (!categoria && data.results.length > 0) setCategoria(data.results[0].id);
    } catch {
    }
  };

  useEffect(() => { load(); loadcategorias(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!categoria) return setError("Seleccione una categoria");
      if (!nombre.trim() || !codigo.trim()) return setError("nombre y codigo son requeridos");

      const payload = {
        categoria: Number(categoria),
        nombre: nombre.trim(),
        precio: Number(precio),
        codigo: codigo.trim(),
        descripcion: descripcion.trim(),
      };

      if (editId) await updatePlatoApi(editId, payload);
      else await createPlatoApi(payload as any);

      setEditId(null);
      setnombre("");
      setcodigo("");
      setdescripcion("");
      await load();
    } catch {
      setError("No se pudo guardar plato. ¿Token admin?");
    }
  };

  const startEdit = (item: Plato) => {
    setEditId(item.id);
    setCategoria(item.categoria);
    setnombre(item.nombre);
    setprecio(item.precio);
    setcodigo(item.codigo);
    setdescripcion(item.descripcion || "");
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deletePlatoApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar plato. ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin platos (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>

            <FormControl sx={{ width: 260 }}>
              <InputLabel id="categoria-label">Categoria</InputLabel>
              <Select
                labelId="categoria-label"
                label="Categoria"
                value={categoria}
                onChange={(e) => setCategoria(Number(e.target.value))}
              >
                {categorias.map((item) => (
                  <MenuItem key={item.id} value={item.id}>
                    {item.nombre} (#{item.id})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField label="nombre" value={nombre} onChange={(e) => setnombre(e.target.value)} fullWidth />
            <TextField label="precio" type="number" value={precio} onChange={(e) => setprecio(Number(e.target.value))} sx={{ width: 160 }} />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField label="codigo" value={codigo} onChange={(e) => setcodigo(e.target.value)} sx={{ width: 220 }} />
            <TextField label="descripcion" value={descripcion} onChange={(e) => setdescripcion(e.target.value)} sx={{ width: 220 }} />

            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={() => { setEditId(null); setnombre(""); setcodigo(""); setdescripcion(""); }}>Limpiar</Button>
            <Button variant="outlined" onClick={() => { load(); loadcategorias(); }}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Categoria</TableCell>
              <TableCell>nombre</TableCell>
              <TableCell>precio</TableCell>
              <TableCell>codigo</TableCell>
              <TableCell>descripcion</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.categoria_nombre ?? item.categoria}</TableCell>
                <TableCell>{item.nombre}</TableCell>
                <TableCell>{item.precio}</TableCell>
                <TableCell>{item.codigo}</TableCell>
                <TableCell>{item.descripcion || "-"}</TableCell>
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











