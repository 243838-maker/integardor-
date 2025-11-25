// ========================================
// 2. js/utils.js - Funciones Auxiliares
// ========================================

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

function getUrlParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

function formatPrice(price) {
  return `$${price.toLocaleString('es-MX')}`;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

const Storage = {
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  }
};

function updateCartCount() {
  const cart = Storage.get('cart') || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountElement = document.getElementById('cart-count');
  
  if (cartCountElement) {
    if (totalItems > 0) {
      cartCountElement.textContent = totalItems;
      cartCountElement.classList.remove('hidden');
    } else {
      cartCountElement.classList.add('hidden');
    }
  }
}

function updateFavoritesCount() {
  const favorites = Storage.get('favorites') || [];
  const favCount = favorites.length;
  const favCountElement = document.getElementById('favorites-count');
  
  if (favCountElement) {
    if (favCount > 0) {
      favCountElement.textContent = favCount;
      favCountElement.classList.remove('hidden');
    } else {
      favCountElement.classList.add('hidden');
    }
  }
}

function openSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) {
    modal.classList.remove('hidden');
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.focus();
      searchInput.value = '';
      renderSearchResults('');
    }
  }
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function renderSearchResults(query) {
  const searchResults = document.getElementById('search-results');
  if (!searchResults) return;

  if (!query.trim()) {
    searchResults.innerHTML = `
      <div class="search-empty">
        <p>Escribe para buscar productos...</p>
      </div>
    `;
    return;
  }

  const products = PRODUCTS_DATA || [];
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase()) ||
    product.description.toLowerCase().includes(query.toLowerCase())
  );

  if (filteredProducts.length === 0) {
    searchResults.innerHTML = `
      <div class="search-empty">
        <p>No se encontraron productos para "${query}"</p>
      </div>
    `;
    return;
  }

  let resultsHTML = '';
  filteredProducts.forEach(product => {
    resultsHTML += `
      <div class="search-result-item" onclick="window.location.href='producto.html?id=${product.id}'">
        <img src="${product.image}" alt="${product.name}">
        <div class="search-result-info">
          <div class="search-result-name">${product.name}</div>
          <div class="search-result-price">${formatPrice(product.price)}</div>
        </div>
      </div>
    `;
  });

  searchResults.innerHTML = resultsHTML;
}

function navigateToProfile() {
  const user = Storage.get('currentUser');
  if (user) {
    window.location.href = 'perfil.html';
  } else {
    window.location.href = 'login.html';
  }
}

function showLoading() {
  const loader = document.createElement('div');
  loader.id = 'loading-spinner';
  loader.className = 'loading-spinner';
  loader.innerHTML = '<div class="spinner"></div>';
  document.body.appendChild(loader);
}

function hideLoading() {
  const loader = document.getElementById('loading-spinner');
  if (loader) {
    loader.remove();
  }
}

function initSearchListener() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    const debouncedSearch = debounce((value) => {
      renderSearchResults(value);
    }, 300);

    searchInput.addEventListener('input', function() {
      debouncedSearch(this.value);
    });
  }
}

document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  updateFavoritesCount();
  initSearchListener();
  
  const searchModal = document.getElementById('search-modal');
  if (searchModal) {
    searchModal.addEventListener('click', function(e) {
      if (e.target === searchModal) {
        closeSearchModal();
      }
    });
  }
});

window.showToast = showToast;
window.getUrlParam = getUrlParam;
window.formatPrice = formatPrice;
window.isValidEmail = isValidEmail;
window.isValidPhone = isValidPhone;
window.Storage = Storage;
window.updateCartCount = updateCartCount;
window.updateFavoritesCount = updateFavoritesCount;
window.openSearchModal = openSearchModal;
window.closeSearchModal = closeSearchModal;
window.navigateToProfile = navigateToProfile;
window.showLoading = showLoading;
window.hideLoading = hideLoading;