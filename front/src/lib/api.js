const API_URL = 'http://localhost:3001/api';

export async function obtenerProductos(categoria = 'todas', busqueda = '') {
  const params = new URLSearchParams();
  if (categoria && categoria !== 'todas') params.append('categoria', categoria);
  if (busqueda && busqueda.trim() !== '') params.append('busqueda', busqueda.trim());

  const query = params.toString() ? `?${params.toString()}` : '';
  const res = await fetch(`${API_URL}/productos${query}`);

  if (!res.ok) {
    throw new Error('No se pudo cargar el catálogo desde el servidor.');
  }
  return await res.json();
}

export async function crearProducto(datosProducto) {
  const res = await fetch(`${API_URL}/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosProducto),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Error al crear el producto.');
  }
  return data;
}

export async function eliminarProducto(id) {
  const res = await fetch(`${API_URL}/productos/${id}`, {
    method: 'DELETE',
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Error al eliminar el producto.');
  }
  return data;
}

export async function enviarPedido(pedido) {
  const res = await fetch(`${API_URL}/pedidos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pedido),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Error al registrar el pedido.');
  }
  return data;
}

export async function enviarContacto(datosContacto) {
  const res = await fetch(`${API_URL}/contacto`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosContacto),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Error al enviar el mensaje.');
  }
  return data;
}