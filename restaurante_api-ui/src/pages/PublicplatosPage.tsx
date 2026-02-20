import { useEffect, useState } from "react";
import { Container, Paper, Typography, Button, Stack, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
import { type Plato, listplatosPublicApi } from "../api/platos.api";

export default function PublicplatosPage() {
  const [items, setItems] = useState<Plato[]>([]);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listplatosPublicApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar la lista pública. ¿Backend encendido?");
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="h5">Lista de platos (Público)</Typography>
          <Button variant="outlined" onClick={load}>Refrescar</Button>
        </Stack>

        {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Categoria</TableCell>
              <TableCell>nombre</TableCell>
              <TableCell>precio</TableCell>
              <TableCell>codigo</TableCell>
              <TableCell>descripcion</TableCell>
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
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}