// producto.js - Gestión de la página de detalle del producto

let productoActual = null;
let tallaSeleccionada = null;
let cantidadSeleccionada = 1;

document.addEventListener('DOMContentLoaded', function() {
  const productoId = getUrlParam('id');
  
  if (!productoId) {
    window.location.href = 'index.html';
    return;
  }
  
  cargarProducto(productoId);
  inicializarEventos();
});

function cargarProducto(productoId) {
  // Buscar producto en PRODUCTS_DATA
  productoActual = PRODUCTS_DATA.find(p => p.id === productoId);
  
  if (!productoActual) {
    showToast('Producto no encontrado', 'error');
    setTimeout(() => window.location.href = 'index.html', 1000);
    return;
  }
  
  mostrarProducto();
  cargarProductosRelacionados();
}

function mostrarProducto() {
  // Título y precio
  document.getElementById('producto-titulo').textContent = productoActual.name;
  document.getElementById('producto-precio').textContent = formatPrice(productoActual.price);
  
  // Descripción
  document.getElementById('producto-descripcion').textContent = 
    productoActual.description || 'Producto artesanal de alta calidad.';
  
  // Imagen
  document.getElementById('producto-imagen').src = productoActual.image;
  document.getElementById('producto-imagen').alt = productoActual.name;
  
  // Favorito
  const esFavorito = verificarFavorito(productoActual.id);
  const btnFavorito = document.getElementById('btn-favorito');
  if (esFavorito) {
    btnFavorito.classList.add('active');
  }
  
  // Tallas (solo para ropa)
  const esAccesorio = productoActual.category === 'accesorios';
  
  if (esAccesorio) {
    document.getElementById('talla-selector').style.display = 'none';
  } else {
    document.getElementById('talla-selector').style.display = 'block';
    inicializarSelectorTallas();
  }
}

function inicializarSelectorTallas() {
  const tallas = document.querySelectorAll('.talla-btn');
  
  tallas.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remover selección anterior
      tallas.forEach(b => b.classList.remove('selected'));
      
      // Seleccionar esta talla
      this.classList.add('selected');
      tallaSeleccionada = this.dataset.size;
      
      // Ocultar error
      document.getElementById('talla-error').classList.add('hidden');
    });
  });
}

function inicializarEventos() {
  // Botones de cantidad
  document.getElementById('btn-menos').addEventListener('click', () => {
    if (cantidadSeleccionada > 1) {
      cantidadSeleccionada--;
      document.getElementById('cantidad-input').value = cantidadSeleccionada;
    }
  });
  
  document.getElementById('btn-mas').addEventListener('click', () => {
    if (cantidadSeleccionada < 10) {
      cantidadSeleccionada++;
      document.getElementById('cantidad-input').value = cantidadSeleccionada;
    }
  });
  
  // Botón agregar al carrito
  document.getElementById('btn-agregar-carrito').addEventListener('click', agregarAlCarrito);
  
  // Botón comprar ahora
  document.getElementById('btn-comprar-ahora').addEventListener('click', comprarAhora);
  
  // Botón favorito
  document.getElementById('btn-favorito').addEventListener('click', toggleFavorito);
}

function agregarAlCarrito() {
  // Validar talla (solo para ropa)
  const esAccesorio = productoActual.category === 'accesorios';
  
  if (!esAccesorio && !tallaSeleccionada) {
    document.getElementById('talla-error').classList.remove('hidden');
    return;
  }
  
  // Agregar al carrito usando CartManager
  const success = CartManager.addItem(productoActual, tallaSeleccionada);
  
  if (success) {
    // Resetear selección
    cantidadSeleccionada = 1;
    document.getElementById('cantidad-input').value = 1;
    if (!esAccesorio) {
      document.querySelectorAll('.talla-btn').forEach(btn => {
        btn.classList.remove('selected');
      });
      tallaSeleccionada = null;
    }
  }
}

function comprarAhora() {
  agregarAlCarrito();
  setTimeout(() => {
    window.location.href = 'carrito.html';
  }, 500);
}

function toggleFavorito() {
  const favoritos = obtenerFavoritos();
  const index = favoritos.indexOf(productoActual.id);
  const btnFavorito = document.getElementById('btn-favorito');
  
  if (index > -1) {
    favoritos.splice(index, 1);
    btnFavorito.classList.remove('active');
    showToast('Eliminado de favoritos', 'info');
  } else {
    favoritos.push(productoActual.id);
    btnFavorito.classList.add('active');
    showToast('Agregado a favoritos', 'success');
  }
  
  guardarFavoritos(favoritos);
  updateFavoritesCount();
}

function cargarProductosRelacionados() {
  if (!productoActual.category) return;
  
  // Filtrar productos de la misma categoría
  const relacionados = PRODUCTS_DATA
    .filter(p => p.category === productoActual.category && p.id !== productoActual.id)
    .slice(0, 4); // Máximo 4 productos
  
  if (relacionados.length > 0) {
    mostrarProductosRelacionados(relacionados);
  }
}

function mostrarProductosRelacionados(productos) {
  document.getElementById('productos-relacionados').style.display = 'block';
  const grid = document.getElementById('relacionados-grid');
  
  grid.innerHTML = productos.map(producto => `
    <div class="producto-relacionado" onclick="window.location.href='producto.html?id=${producto.id}'">
      <img src="${producto.image}" alt="${producto.name}" class="producto-relacionado-imagen">
      <div class="producto-relacionado-info">
        <h3 class="producto-relacionado-nombre">${producto.name}</h3>
        <p class="producto-relacionado-precio">${formatPrice(producto.price)}</p>
      </div>
    </div>
  `).join('');
}

// Utilidades de favoritos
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