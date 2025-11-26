
import './styles.css';
import App from './App.js';

const app = document.getElementById('app');
app.innerHTML = App();

// Initialize router when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Import router dynamically to avoid circular dependency
  import('./services/router.js').then(module => {
    module.default();
  });
});

