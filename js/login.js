// ========================================
// 6. js/login.js - Iniciar Sesión
// ========================================

// Para login.html
document.addEventListener('DOMContentLoaded', function() {
  if (AuthManager.isAuthenticated()) {
    window.location.href = 'perfil.html';
    return;
  }

  const loginForm = document.getElementById('login-form');
  
  loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
      showToast('Por favor completa todos los campos', 'error');
      return;
    }
    
    if (!isValidEmail(email)) {
      showToast('Email inválido', 'error');
      return;
    }
    
    await AuthManager.login(email, password);
  });
  
  document.getElementById('login-password').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      loginForm.dispatchEvent(new Event('submit'));
    }
  });
});



