const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export async function buscarRecetasPorNombre(nombre = '') {
  const res = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(nombre)}`);
  if (!res.ok) throw new Error('Error al buscar recetas');
  const data = await res.json();
  return data.meals || [];
}

export async function obtenerCategorias() {
  const res = await fetch(`${BASE_URL}/categories.php`);
  if (!res.ok) throw new Error('Error al cargar categorías');
  const data = await res.json();
  return data.categories || [];
}

export async function filtrarPorCategoria(categoria) {
  const res = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(categoria)}`);
  if (!res.ok) throw new Error('Error al filtrar por categoría');
  const data = await res.json();
  return data.meals || [];
}

export async function obtenerDetalleReceta(id) {
  const res = await fetch(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Error al cargar el detalle de la receta');
  const data = await res.json();
  return data.meals ? data.meals[0] : null;
}

export async function obtenerRecetaAleatoria() {
  const res = await fetch(`${BASE_URL}/random.php`);
  if (!res.ok) throw new Error('Error al cargar la receta destacada');
  const data = await res.json();
  return data.meals ? data.meals[0] : null;
}
