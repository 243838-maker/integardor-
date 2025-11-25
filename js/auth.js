// ========================================
// 3. js/auth.js - Sistema de Autenticación
// ========================================

const AuthManager = {
  getCurrentUser() {
    return Storage.get('currentUser');
  },

  isAuthenticated() {
    const user = this.getCurrentUser();
    return user && user.token;
  },

  setCurrentUser(user) {
    Storage.set('currentUser', user);
  },

  logout() {
    Storage.remove('currentUser');
    showToast('Sesión cerrada exitosamente', 'info');
    window.location.href = 'index.html';
  },

  async login(email, password) {
    try {
      showLoading();
      
      const users = Storage.get('users') || [];
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        hideLoading();
        showToast('Email o contraseña incorrectos', 'error');
        return false;
      }
      
      const userWithToken = {
        ...user,
        token: 'token_' + Math.random().toString(36).substr(2, 9)
      };
      
      this.setCurrentUser(userWithToken);
      hideLoading();
      showToast('¡Bienvenido ' + user.firstName + '!', 'success');
      
      setTimeout(() => {
        window.location.href = 'perfil.html';
      }, 500);
      
      return true;
    } catch (error) {
      hideLoading();
      console.error('Error en login:', error);
      showToast('Error al iniciar sesión', 'error');
      return false;
    }
  },

  async register(userData) {
    try {
      showLoading();
      
      if (!this.validateRegistration(userData)) {
        hideLoading();
        return false;
      }
      
      const users = Storage.get('users') || [];
      
      if (users.find(u => u.email === userData.email)) {
        hideLoading();
        showToast('El email ya está registrado', 'error');
        return false;
      }
      
      const newUser = {
        id: 'user_' + Date.now(),
        ...userData,
        createdAt: new Date().toISOString()
      };
      
      users.push(newUser);
      Storage.set('users', users);
      
      const userWithToken = {
        ...newUser,
        token: 'token_' + Math.random().toString(36).substr(2, 9)
      };
      
      this.setCurrentUser(userWithToken);
      hideLoading();
      showToast('¡Cuenta creada exitosamente!', 'success');
      
      setTimeout(() => {
        window.location.href = 'perfil.html';
      }, 500);
      
      return true;
    } catch (error) {
      hideLoading();
      console.error('Error en registro:', error);
      showToast('Error al crear la cuenta', 'error');
      return false;
    }
  },

  validateRegistration(userData) {
    if (!userData.firstName || !userData.firstName.trim()) {
      showToast('El nombre es requerido', 'error');
      return false;
    }
    
    if (!userData.lastName || !userData.lastName.trim()) {
      showToast('El apellido es requerido', 'error');
      return false;
    }
    
    if (!userData.email || !isValidEmail(userData.email)) {
      showToast('Email inválido', 'error');
      return false;
    }
    
    if (!userData.phone || !isValidPhone(userData.phone)) {
      showToast('Teléfono inválido (10 dígitos)', 'error');
      return false;
    }
    
    if (!userData.password || userData.password.length < 6) {
      showToast('La contraseña debe tener al menos 6 caracteres', 'error');
      return false;
    }
    
    return true;
  },

  requireAuth() {
    if (!this.isAuthenticated()) {
      showToast('Debes iniciar sesión', 'error');
      setTimeout(() => {
        window.location.href = 'login.html?redirect=' + window.location.pathname;
      }, 1000);
      return false;
    }
    return true;
  }
};

window.AuthManager = AuthManager;


