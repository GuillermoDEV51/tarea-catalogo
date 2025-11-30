// 1) arreglo vacío que representa el catálogo
const catalogo = [];

// helper para generar id incremental
let nextId = 1;
function generateId() {
  return nextId++;
}

// Referencias DOM
const productTableBody = document.querySelector('#productTable tbody');
const totalStockEl = document.getElementById('totalStock');
const totalValueEl = document.getElementById('totalValue');
const form = document.getElementById('productForm');
const searchInput = document.getElementById('searchInput');
const btnSearch = document.getElementById('btnSearch');
const btnShowAll = document.getElementById('btnShowAll');
const filterCategory = document.getElementById('filterCategory');
const btnFilter = document.getElementById('btnFilter');

// 2) definir al menos 3 elementos — los añadimos con .push()
catalogo.push({ id: generateId(), nombre: 'Camiseta', categoria: 'Ropa', precio: 20.00, stock: 10 });
catalogo.push({ id: generateId(), nombre: 'Gorra', categoria: 'Accesorios', precio: 12.50, stock: 5 });
catalogo.push({ id: generateId(), nombre: 'Mug', categoria: 'Hogar', precio: 8.00, stock: 20 });

// 6)Función para calcular agregados
function calcularAgregados(arr) {
  const totalStock = arr.reduce((acc, p) => acc + Number(p.stock), 0);
  const totalValue = arr.reduce((acc, p) => acc + (Number(p.stock) * Number(p.precio)), 0);
  return { totalStock, totalValue };
}

// 5) Función para listar productos en la tabla
function listar(arr) {
 
  productTableBody.innerHTML = '';

  arr.forEach((p, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${p.nombre}</td>
      <td>${p.categoria ?? ''}</td>
      <td>$${Number(p.precio).toFixed(2)}</td>
      <td>${p.stock}</td>
      <td>$${(p.precio * p.stock).toFixed(2)}</td>
      <td style="text-align:center;">
        <button class="delete-btn" data-index="${index}">Eliminar</button>
      </td>
    `;
    productTableBody.appendChild(tr);
  });

  const { totalStock, totalValue } = calcularAgregados(arr);
  totalStockEl.textContent = `Stock total: ${totalStock}`;
  totalValueEl.textContent = `Valor total inventario: $${totalValue.toFixed(2)}`;

  // Agregar eventos a botones eliminar
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'), 10);
      catalogo.splice(idx, 1);
      listar(catalogo);
    });
  });
}

// 4) Tarea Consultas simples: buscar por nombre (case-insensitive)
function buscarPorNombre(nombre) {
  const q = nombre.trim().toLowerCase();
  return catalogo.filter(p => p.nombre.toLowerCase().includes(q));
}

// Filtrar por categoría
function filtrarPorCategoria(cat) {
  const q = cat.trim().toLowerCase();
  return catalogo.filter(p => p.categoria && p.categoria.toLowerCase() === q);
}

// 3) Utilizar el metodo .push() para agregar producto desde el formulario
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('name').value.trim();
  const precio = parseFloat(document.getElementById('price').value.trim());
  const stock = parseInt(document.getElementById('stock').value.trim(), 10);
  const categoria = document.getElementById('category').value.trim();

  // Validación manual
  if(isNaN(precio) || precio < 0) {
    alert("Precio inválido. Debe ser un número mayor o igual a 0.");
    return;
  }
  if(isNaN(stock) || stock < 0) {
    alert("Stock inválido. Debe ser un número entero mayor o igual a 0.");
    return;
  }

  const nuevo = { id: generateId(), nombre, precio, stock, categoria };
  catalogo.push(nuevo);

  form.reset();
  listar(catalogo);
});

// Botones de consulta
btnSearch.addEventListener('click', () => {
  const q = searchInput.value;
  listar(q ? buscarPorNombre(q) : catalogo);
});

btnShowAll.addEventListener('click', () => listar(catalogo));

btnFilter.addEventListener('click', () => {
  const cat = filterCategory.value;
  listar(cat ? filtrarPorCategoria(cat) : catalogo);
});

// Enter en inputs para ejecutar búsqueda o filtro
searchInput.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') {
    e.preventDefault();
    const q = searchInput.value;
    listar(q ? buscarPorNombre(q) : catalogo);
  }
});

filterCategory.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') {
    e.preventDefault();
    const cat = filterCategory.value;
    listar(cat ? filtrarPorCategoria(cat) : catalogo);
  }
});

// Inicializar vista con los 3 items añadidos
listar(catalogo);
