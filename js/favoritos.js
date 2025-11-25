// favoritos.js - Página de Favoritos

document.addEventListener('DOMContentLoaded', function() {
  cargarFavoritos();
});

function cargarFavoritos() {
  const favoritos = Storage.get('favorites') || [];
  
  // Obtener productos favoritos
  const productosFavoritos = PRODUCTS_DATA.filter(p => 
    favoritos.includes(p.id)
  );
  
  mostrarProductosFavoritos(productosFavoritos);
  actualizarContador(productosFavoritos.length);
}

function mostrarProductosFavoritos(productos) {
  const grid = document.getElementById('productos-grid');
  const noProductos = document.getElementById('no-productos');

  if (productos.length === 0) {
    grid.innerHTML = '';
    noProductos.classList.remove('hidden');
    return;
  }

  noProductos.classList.add('hidden');

  grid.innerHTML = productos.map(producto => {
    return `
      <div class="producto-card" data-producto-id="${producto.id}">
        <div class="producto-imagen-container">
          <img src="${producto.image}" alt="${producto.name}" class="producto-imagen">
          <button class="producto-favorito active" 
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

function toggleFavorito(event, productoId) {
  event.stopPropagation();
  
  const favoritos = Storage.get('favorites') || [];
  const index = favoritos.indexOf(productoId);
  
  if (index > -1) {
    favoritos.splice(index, 1);
    showToast('Eliminado de favoritos', 'info');
  } else {
    favoritos.push(productoId);
    showToast('Agregado a favoritos', 'success');
  }
  
  Storage.set('favorites', favoritos);
  updateFavoritesCount();
  
  // Actualizar UI
  const btn = event.currentTarget;
  btn.classList.toggle('active');
  
  // Recargar favoritos
  setTimeout(() => {
    cargarFavoritos();
  }, 300);
}
