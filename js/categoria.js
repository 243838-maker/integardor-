// categoria.js - Gestión de la página de categorías

let categoriaActual = null;
let productosFiltrados = [];

document.addEventListener('DOMContentLoaded', function() {
  // Obtener categoría de la URL
  categoriaActual = getUrlParam('cat');
  
  if (!categoriaActual) {
    window.location.href = 'index.html';
    return;
  }

  inicializarCategoria();
  inicializarFiltros();
});

function inicializarCategoria() {
  // Actualizar título
  const titulo = document.getElementById('categoria-title');
  titulo.textContent = capitalize(categoriaActual);

  // Cargar productos de la categoría
  cargarProductos();

  // Mostrar/ocultar filtro de tallas
  const tallasFiltro = document.getElementById('tallas-filtro');
  if (categoriaActual === 'accesorios') {
    tallasFiltro.style.display = 'none';
  } else {
    tallasFiltro.style.display = 'block';
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function cargarProductos() {
  const productos = PRODUCTS_DATA.filter(p => p.category === categoriaActual);
  productosFiltrados = productos;
  mostrarProductos(productos);
  actualizarContador(productos.length);
}

function mostrarProductos(productos) {
  const grid = document.getElementById('productos-grid');
  const noProductos = document.getElementById('no-productos');

  if (productos.length === 0) {
    grid.innerHTML = '';
    noProductos.classList.remove('hidden');
    return;
  }

  noProductos.classList.add('hidden');

  grid.innerHTML = productos.map(producto => {
    const esFavorito = verificarFavorito(producto.id);
    
    return `
      <div class="producto-card" data-producto-id="${producto.id}">
        <div class="producto-imagen-container">
          <img src="${producto.image}" alt="${producto.name}" class="producto-imagen">
          <button class="producto-favorito ${esFavorito ? 'active' : ''}" 
                  data-producto-id="${producto.id}"
                  onclick="toggleFavorito(event, '${producto.id}')">
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        <div class="producto-info">
          <h3 class="producto-nombre">${producto.name}</h3>
          <p class="producto-precio">${formatPrice(producto.price)}</p>
        </div>
      </div>
    `;
  }).join('');

  // Agregar event listeners a las tarjetas
  document.querySelectorAll('.producto-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.producto-favorito')) {
        const productoId = card.dataset.productoId;
        window.location.href = `producto.html?id=${productoId}`;
      }
    });
  });
}

function actualizarContador(cantidad) {
  document.getElementById('productos-count').textContent = 
    `${cantidad} producto${cantidad !== 1 ? 's' : ''}`;
}

// Inicializar filtros
function inicializarFiltros() {
  const filtrosBtn = document.getElementById('filtros-btn');
  const filtrosPanel = document.getElementById('filtros-panel');
  const aplicarBtn = document.getElementById('aplicar-filtros');

  filtrosBtn.addEventListener('click', () => {
    filtrosPanel.classList.toggle('hidden');
  });

  aplicarBtn.addEventListener('click', aplicarFiltros);
}

function aplicarFiltros() {
  const ordenar = document.getElementById('ordenar').value;
  
  let productos = PRODUCTS_DATA.filter(p => p.category === categoriaActual);

  // Ordenar
  productos = ordenarProductos(productos, ordenar);

  productosFiltrados = productos;
  mostrarProductos(productos);
  actualizarContador(productos.length);
}

function ordenarProductos(productos, criterio) {
  const productosOrdenados = [...productos];
  
  switch(criterio) {
    case 'precio-asc':
      return productosOrdenados.sort((a, b) => a.price - b.price);
    case 'precio-desc':
      return productosOrdenados.sort((a, b) => b.price - a.price);
    default:
      return productosOrdenados;
  }
}

// Sistema de favoritos
function toggleFavorito(event, productoId) {
  event.stopPropagation();
  
  const favoritos = obtenerFavoritos();
  const index = favoritos.indexOf(productoId);
  
  if (index > -1) {
    favoritos.splice(index, 1);
    showToast('Eliminado de favoritos', 'info');
  } else {
    favoritos.push(productoId);
    showToast('Agregado a favoritos', 'success');
  }
  
  guardarFavoritos(favoritos);
  
  // Actualizar UI
  const btn = event.currentTarget;
  btn.classList.toggle('active');
  
  // Actualizar contador
  updateFavoritesCount();
}

function verificarFavorito(productoId) {
  const favoritos = obtenerFavoritos();
  return favoritos.includes(productoId);
}

function obtenerFavoritos() {
  const favoritos = Storage.get('favorites');
  return favoritos || [];
}

function guardarFavoritos(favoritos) {
  Storage.set('favorites', favoritos);
}