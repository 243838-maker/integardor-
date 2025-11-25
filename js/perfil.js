// ========================================
// 8. js/perfil.js - Perfil de Usuario
// ========================================

// Para perfil.html
document.addEventListener('DOMContentLoaded', function() {
  if (!AuthManager.isAuthenticated()) {
    showToast('Debes iniciar sesión para acceder a tu perfil', 'error');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1000);
    return;
  }

  loadUserProfile();
});

function loadUserProfile() {
  const user = AuthManager.getCurrentUser();
  
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  const welcomeTitle = document.getElementById('welcome-title');
  const userEmail = document.getElementById('user-email');
  
  const firstName = user.firstName || 'Usuario';
  welcomeTitle.textContent = `¡Hola, ${firstName}!`;
  userEmail.textContent = user.email || '';
}

function logout() {
  if (confirm('¿Estás seguro que deseas cerrar sesión?')) {
    AuthManager.logout();
  }
}