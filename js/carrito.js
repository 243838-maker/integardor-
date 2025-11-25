// carrito.js - Gestión del carrito de compras

const COSTO_ENVIO = 150;
const ENVIO_GRATIS_MINIMO = 1200;

let carritoActual = [];

document.addEventListener('DOMContentLoaded', function() {
  cargarCarrito();
  actualizarVistaCarrito();
  inicializarEventos();
});

function cargarCarrito() {
  carritoActual = CartManager.getCart();
}

function inicializarEventos() {
  const btnFinalizar = document.getElementById('btn-finalizar');
  if (btnFinalizar) {
    btnFinalizar.addEventListener('click', finalizarCompra);
  }
}

function actualizarVistaCarrito() {
  const carritoVacio = document.getElementById('carrito-vacio');
  const carritoContenido = document.getElementById('carrito-contenido');

  if (carritoActual.length === 0) {
    carritoVacio.classList.remove('hidden');
    carritoContenido.classList.add('hidden');
    return;
  }

  carritoVacio.classList.add('hidden');
  carritoContenido.classList.remove('hidden');
  
  mostrarItems();
  actualizarResumen();
}

function mostrarItems() {
  const lista = document.getElementById('items-lista');
  
  lista.innerHTML = carritoActual.map((item, index) => `
    <div class="carrito-item" data-index="${index}">
      <img src="${item.image}" alt="${item.name}" class="item-imagen">
      
      <div class="item-info">
        <h3 class="item-nombre">${item.name}</h3>
        ${item.size ? `<p class="item-talla">Talla: <strong>${item.size}</strong></p>` : ''}
        
        <div class="item-cantidad-control">
          <button class="btn-cantidad-carrito" onclick="cambiarCantidad('${item.id}', '${item.size || ''}', ${item.quantity - 1})"
                  ${item.quantity <= 1 ? 'disabled' : ''}>
            -
          </button>
          <span class="cantidad-display">${item.quantity}</span>
          <button class="btn-cantidad-carrito" onclick="cambiarCantidad('${item.id}', '${item.size || ''}', ${item.quantity + 1})"
                  ${item.quantity >= 10 ? 'disabled' : ''}>
            +
          </button>
        </div>
      </div>
      
      <div class="item-acciones">
        <p class="item-precio">${formatPrice(item.price * item.quantity)}</p>
        <button class="btn-eliminar" onclick="eliminarItem('${item.id}', '${item.size || ''}')">
          Eliminar
        </button>
      </div>
    </div>
  `).join('');
}

function cambiarCantidad(itemId, size, newQuantity) {
  if (newQuantity <= 0 || newQuantity > 10) return;
  
  CartManager.updateQuantity(itemId, size, newQuantity);
  cargarCarrito();
  actualizarVistaCarrito();
}

function eliminarItem(itemId, size) {
  if (confirm('¿Estás seguro de eliminar este producto?')) {
    CartManager.removeItem(itemId, size);
    cargarCarrito();
    actualizarVistaCarrito();
  }
}

function actualizarResumen() {
  const subtotal = CartManager.getTotal();
  const envio = subtotal >= ENVIO_GRATIS_MINIMO ? 0 : COSTO_ENVIO;
  const total = subtotal + envio;
  
  document.getElementById('subtotal').textContent = formatPrice(subtotal);
  document.getElementById('envio').textContent = envio === 0 ? 'GRATIS' : formatPrice(envio);
  document.getElementById('total').textContent = formatPrice(total);
  
  // Info de envío
  const envioInfo = document.getElementById('envio-info');
  if (envio === 0) {
    envioInfo.className = 'envio-info';
    envioInfo.innerHTML = '✓ ¡Tienes envío gratis!';
  } else {
    const faltante = ENVIO_GRATIS_MINIMO - subtotal;
    envioInfo.className = 'envio-info warning';
    envioInfo.innerHTML = `Te faltan ${formatPrice(faltante)} para envío gratis`;
  }
}

function finalizarCompra() {
  if (CartManager.getTotalItems() === 0) {
    showToast('Tu carrito está vacío', 'error');
    return;
  }

  // Verificar autenticación
  if (!AuthManager.isAuthenticated()) {
    showToast('Debes iniciar sesión para completar tu compra', 'error');
    setTimeout(() => {
      // Guardar intención de compra
      Storage.set('redirectAfterLogin', 'carrito.html');
      window.location.href = 'login.html';
    }, 1000);
    return;
  }

  // Mostrar mensaje de éxito y limpiar carrito
  showToast('¡Compra realizada con éxito!', 'success');
  
  // Guardar pedido en el historial (simulación)
  guardarPedido();
  
  // Limpiar carrito
  CartManager.clearCart();
  
  // Redirigir al perfil
  setTimeout(() => {
    window.location.href = 'perfil.html';
  }, 2000);
}

function guardarPedido() {
  const user = AuthManager.getCurrentUser();
  if (!user) return;
  
  const pedido = {
    id: 'pedido_' + Date.now(),
    userId: user.id,
    items: [...carritoActual],
    subtotal: CartManager.getTotal(),
    envio: CartManager.getTotal() >= ENVIO_GRATIS_MINIMO ? 0 : COSTO_ENVIO,
    total: CartManager.getTotal() + (CartManager.getTotal() >= ENVIO_GRATIS_MINIMO ? 0 : COSTO_ENVIO),
    fecha: new Date().toISOString(),
    estado: 'Pendiente'
  };
  
  // Obtener pedidos existentes
  const pedidos = Storage.get('pedidos') || [];
  pedidos.push(pedido);
  Storage.set('pedidos', pedidos);
}