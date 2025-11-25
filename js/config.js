// ========================================
// 1. js/config.js - Configuración y Datos
// ========================================

const API_CONFIG = {
  BASE_URL: 'http://localhost:3000/api',
  ENDPOINTS: {
    PRODUCTOS: '/productos',
    PRODUCTO_DETALLE: '/productos/:id',
    PRODUCTOS_CATEGORIA: '/productos/categoria/:cat',
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PERFIL: '/auth/perfil',
    LOGOUT: '/auth/logout',
    CARRITO: '/carrito',
    CARRITO_ITEM: '/carrito/:id',
    PEDIDOS: '/pedidos',
    PEDIDO_DETALLE: '/pedidos/:id',
    FAVORITOS: '/favoritos',
    FAVORITO_TOGGLE: '/favoritos/:id',
    DIRECCION: '/usuario/direccion',
    ACTUALIZAR_PERFIL: '/usuario/perfil'
  }
};

const PRODUCTS_DATA = [
  {
    id: '1',
    name: 'Playera oversize',
    price: 350,
    image: 'https://images.unsplash.com/photo-1615561001778-c8588cb85033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGdyYXBoaWMlMjB0c2hpcnQlMjB3b21hbnxlbnwxfHx8fDE3NjM5MTYyMjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'mujer',
    description: 'Playera oversize con diseño gráfico exclusivo.'
  },
  {
    id: '2',
    name: 'Hoodie beige',
    price: 350,
    image: 'https://images.unsplash.com/photo-1691132254382-93e9b2ccdd7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWlnZSUyMGhvb2RpZSUyMHdvbWFufGVufDF8fHx8MTc2MzkxNjIyMXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'mujer',
    description: 'Hoodie beige con logo REBEL.'
  },
  {
    id: '3',
    name: 'Playera amarilla',
    price: 350,
    image: 'https://images.unsplash.com/photo-1619695440122-6b2a96192c48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjBncmFwaGljJTIwdHNoaXJ0fGVufDF8fHx8MTc2MzkxNjIyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'hombre',
    description: 'Playera amarilla con diseño urbano.'
  },
  {
    id: '4',
    name: 'Hoodie rojo',
    price: 350,
    image: 'https://images.unsplash.com/photo-1554638263-c62cbd0a1dcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBob29kaWUlMjBzdHJlZXR3ZWFyfGVufDF8fHx8MTc2MzkxNTEzMHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'hombre',
    description: 'Hoodie rojo exclusivo.'
  },
  {
    id: '5',
    name: 'Hoodie rosa',
    price: 350,
    image: 'https://images.unsplash.com/photo-1676384662287-fda05549cb3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwaG9vZGllJTIwd29tYW58ZW58MXx8fHwxNzYzOTE2MjIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'mujer',
    description: 'Hoodie rosa pastel.'
  },
  {
    id: '6',
    name: 'Playera Lakers',
    price: 350,
    image: 'https://images.unsplash.com/photo-1611241174644-2463b44bd4ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxha2VycyUyMHRzaGlydHxlbnwxfHx8fDE3NjM5MTYyMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'hombre',
    description: 'Playera negra Lakers.'
  },
  {
    id: '7',
    name: 'Aretes de Vidrio',
    price: 499,
    image: 'https://images.unsplash.com/photo-1724896728499-2e7ecef652a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwYWNjZXNzb3JpZXMlMjByaW5nc3xlbnwxfHx8fDE3NjM5MTUxMzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'accesorios',
    description: 'Set de 3 aretes de vidrio translúcido.'
  }
];

const CATEGORY_IMAGES = {
  hombre: 'https://images.unsplash.com/photo-1554638263-c62cbd0a1dcc?w=1080',
  mujer: 'https://images.unsplash.com/photo-1511550521256-8526928a8af5?w=1080',
  accesorios: 'https://images.unsplash.com/photo-1724896728499-2e7ecef652a8?w=1080'
};

const API = {
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    };
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user && user.token) {
      headers['Authorization'] = `Bearer ${user.token}`;
    }
    
    return headers;
  },

  async request(endpoint, options = {}) {
    try {
      const url = `${API_CONFIG.BASE_URL}${endpoint}`;
      const config = {
        ...options,
        headers: this.getHeaders()
      };

      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error en la petición');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
};

window.API_CONFIG = API_CONFIG;
window.PRODUCTS_DATA = PRODUCTS_DATA;
window.CATEGORY_IMAGES = CATEGORY_IMAGES;
window.API = API;


